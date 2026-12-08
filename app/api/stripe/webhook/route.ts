import Stripe from "stripe";
import { getResend, TO_EMAIL } from "@/lib/resend";

export const runtime = "nodejs";

type Plan = "Starter" | "Pro" | "Création sur mesure";

function configuredPlans(): Map<string, Plan> | null {
  const starter = process.env.STRIPE_STARTER_PRICE_ID;
  const pro = process.env.STRIPE_PRO_PRICE_ID;
  if (!starter || !pro || starter === pro) return null;
  return new Map([[starter, "Starter"], [pro, "Pro"]]);
}

function invoicePlan(invoice: Stripe.Invoice, plans: Map<string, Plan>): Plan | null {
  for (const line of invoice.lines.data) {
    const price = line.pricing?.price_details?.price;
    const priceId = typeof price === "string" ? price : price?.id;
    if (priceId && plans.has(priceId)) return plans.get(priceId) ?? null;
  }
  return null;
}

function subscriptionPlan(subscription: Stripe.Subscription, plans: Map<string, Plan>): Plan | null {
  for (const item of subscription.items.data) {
    const plan = plans.get(item.price.id);
    if (plan) return plan;
  }
  return null;
}

function checkoutPlan(session: Stripe.Checkout.Session): Plan | null {
  if (session.mode === "payment" && session.metadata?.site === "agentic-whatsup.com" && session.metadata.plan === "setup" && session.amount_total === 400000 && session.currency === "eur") return "Création sur mesure";
  if (session.mode !== "subscription" || session.metadata?.site !== "agentic-whatsup.com") return null;
  if (session.metadata.plan === "starter") return "Starter";
  if (session.metadata.plan === "pro") return "Pro";
  return null;
}

async function notify(eventId: string, plan: Plan, subject: string, details: string): Promise<void> {
  const { error } = await getResend().emails.send(
    {
      from: process.env.CONTACT_FROM_EMAIL || "Agentic Whatsup <contact@agentic-whatsup.com>",
      to: TO_EMAIL,
      subject: "[Agentic Whatsup] " + plan + " - " + subject,
      text: details + "\n\nÉvénement Stripe : " + eventId + "\nVérifiez le dossier dans le tableau de bord Stripe avant toute activation ou suspension du service.",
    },
    { idempotencyKey: "agentic-whatsup/" + eventId },
  );
  if (error) throw new Error("Operational email delivery failed.");
}

async function receipt(reference:string,plan:Plan,to:string,amount:number,currency:string):Promise<void>{
 const total=new Intl.NumberFormat('fr',{style:'currency',currency:currency.toUpperCase()}).format(amount/100);
 const {error}=await getResend().emails.send({from:process.env.CONTACT_FROM_EMAIL || 'Agentic Whatsup <contact@agentic-whatsup.com>',to,subject:'Paiement confirmé — Agentic Whatsup '+plan,text:'Votre paiement de '+total+' pour Agentic Whatsup '+plan+' est confirmé.\n\nLa mise en service reste soumise à la vérification de votre entreprise, du numéro et du scénario.\nRéférence : '+reference},{idempotencyKey:'agentic-whatsup/receipt/'+reference});
 if(error)throw new Error('Receipt delivery failed');
}

export async function POST(request: Request): Promise<Response> {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const plans = configuredPlans();
  if (!webhookSecret || !plans) {
    return new Response("Billing integration unavailable", { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) return new Response("Missing signature", { status: 400 });

  let event: Stripe.Event;
  try {
    event = Stripe.webhooks.constructEvent(await request.text(), signature, webhookSecret);
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      const session = event.data.object as Stripe.Checkout.Session;
      const plan = checkoutPlan(session);
      if (plan) {
        await notify(event.id, plan, "commande B2B a verifier", "Statut du paiement : " + session.payment_status);
        const email=session.customer_details?.email || session.customer_email;
        if(session.payment_status==='paid') {
          if(!email)throw new Error('Missing receipt recipient');
          await receipt(session.id,plan,email,session.amount_total || 0,session.currency || 'eur');
        }
      }
    } else if (event.type === "invoice.paid" || event.type === "invoice.payment_failed") {
      const invoice = event.data.object as Stripe.Invoice;
      const plan = invoicePlan(invoice, plans);
      if (plan) {
        const paid = event.type === "invoice.paid";
        const subject = paid ? "paiement reçu" : "paiement échoué";
        await notify(event.id, plan, subject, "État : " + (paid ? "payée" : "paiement échoué"));
        if(paid && invoice.billing_reason!=='subscription_create') {
          if(!invoice.customer_email)throw new Error('Missing invoice receipt recipient');
          await receipt(invoice.id,plan,invoice.customer_email,invoice.amount_paid,invoice.currency);
        }
      }
    } else if (event.type === "customer.subscription.deleted" || event.type === "customer.subscription.updated") {
      const subscription = event.data.object as Stripe.Subscription;
      const plan = subscriptionPlan(subscription, plans);
      if (plan && (event.type === "customer.subscription.deleted" || ["past_due", "unpaid", "paused", "canceled"].includes(subscription.status))) {
        await notify(event.id, plan, "abonnement à vérifier", "État : " + subscription.status);
      }
    }
    return new Response("ok", { status: 200 });
  } catch {
    return new Response("Processing failed", { status: 500 });
  }
}
