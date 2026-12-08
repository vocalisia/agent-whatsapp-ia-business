import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, CreditCard, MessageCircle, ShieldCheck } from "lucide-react";

type Locale = "fr" | "en" | "de" | "nl";
type Tier = "starter" | "pro" | "enterprise";

const baseUrl = "https://agentic-whatsup.com";
const locales: Locale[] = ["fr", "en", "de", "nl"];
const tiers: Tier[] = ["starter", "pro", "enterprise"];
const prices: Record<Tier, string> = { starter: "249 €", pro: "599 €", enterprise: "1 290 €" };

const copy = {
  "fr": {
    "title": "Tarifs agent IA WhatsApp | Agentic Whatsup",
    "description": "Abonnements pour créer vous-même votre agent IA WhatsApp. Création sur mesure et intégration CRM disponibles séparément à 4 000 €.",
    "eyebrow": "Agent IA WhatsApp à créer soi-même",
    "heading": "Créez votre agent IA WhatsApp vous-même.",
    "intro": "Choisissez votre abonnement et configurez votre agent vous-même. Vous préférez nous confier la création et les intégrations ? La prestation sur mesure est proposée à part, à 4 000 € en une fois.",
    "tax": "HT / mois",
    "from": "à partir de",
    "popular": "Recommandé",
    "pay": "Payer avec Stripe",
    "talk": "Parler de cette offre",
    "quote": "Demander un devis",
    "plans": {
      "starter": {
        "name": "Starter",
        "summary": "Votre premier agent IA WhatsApp à créer vous-même.",
        "features": [
          "1 agent et 1 numéro WhatsApp",
          "1 scénario de réponse et de qualification à configurer",
          "Connexion de vos outils par vos soins",
          "Règles de transfert à définir"
        ]
      },
      "pro": {
        "name": "Pro",
        "summary": "Plusieurs scénarios WhatsApp à configurer vous-même.",
        "features": [
          "Plusieurs scénarios métier à paramétrer",
          "Connexions CRM et agenda à configurer",
          "Paramétrage des vocaux et photos selon le périmètre",
          "Règles de transfert et ajustements par vos soins"
        ]
      },
      "enterprise": {
        "name": "Enterprise",
        "summary": "Une offre à configurer pour vos équipes, sur devis.",
        "features": [
          "Plusieurs numéros ou équipes",
          "Périmètre et volumes validés sur devis",
          "Accès et droits à configurer",
          "Support défini au contrat"
        ]
      }
    },
    "noteTitle": "Avant de payer",
    "note": "Les abonnements ci-dessus sont des offres à créer et configurer vous-même. La création sur mesure et l’intégration CRM sont une prestation distincte, non incluse dans le prix mensuel. Offres réservées aux professionnels. L'identité de l'entreprise est vérifiée avant l'activation. La facturation mensuelle débute au paiement Stripe. L'agent n'est pas activé immédiatement : nous validons d'abord le numéro, les accès et le scénario. Les frais Meta WhatsApp, services tiers et travaux hors périmètre sont chiffrés séparément avant votre accord.",
    "helpTitle": "Vous hésitez entre deux offres ?",
    "help": "Un audit gratuit de 30 minutes permet de choisir un premier scénario et de vérifier les connexions nécessaires.",
    "helpCta": "Réserver mon audit gratuit",
    "setup": {
      "tag": "Prestation séparée · Sur mesure",
      "title": "Création de votre agent IA WhatsApp et intégration CRM",
      "description": "Nous créons et configurons votre agent selon vos besoins métier, avec les connexions CRM et les outils définis ensemble.",
      "unit": "Paiement unique",
      "note": "Cette prestation est distincte de l’abonnement mensuel. Le CRM, les connexions et le périmètre sont validés ensemble avant le démarrage. Les abonnements et frais tiers restent séparés.",
      "cta": "Parler de mon projet sur mesure",
      "features": [
        "Création et configuration de votre agent IA WhatsApp",
        "Intégration CRM et connexions aux outils convenus",
        "Scénarios métier, qualification et règles de transfert",
        "Tests de fonctionnement et mise en service"
      ]
    }
  },
  "en": {
    "title": "WhatsApp AI Agent Pricing | Agentic Whatsup",
    "description": "Subscriptions to build your WhatsApp AI agent yourself. Custom creation and CRM integration are available separately for €4,000.",
    "eyebrow": "Build your WhatsApp AI agent yourself",
    "heading": "Build your own WhatsApp AI agent.",
    "intro": "Choose a subscription and configure your agent yourself. Prefer us to handle creation and integrations? The custom service is offered separately for a one-time €4,000 fee.",
    "tax": "excl. tax / month",
    "from": "from",
    "popular": "Recommended",
    "pay": "Pay with Stripe",
    "talk": "Discuss this plan",
    "quote": "Request a quote",
    "plans": {
      "starter": {
        "name": "Starter",
        "summary": "Your first WhatsApp AI agent, built by you.",
        "features": [
          "1 agent and 1 WhatsApp number",
          "1 response and qualification workflow to configure",
          "Connect your tools yourself",
          "Set your own handoff rules"
        ]
      },
      "pro": {
        "name": "Pro",
        "summary": "Several WhatsApp workflows for you to configure.",
        "features": [
          "Multiple business workflows to configure",
          "CRM and calendar connections to set up",
          "Voice and image settings within the agreed scope",
          "Manage handoff rules and adjustments yourself"
        ]
      },
      "enterprise": {
        "name": "Enterprise",
        "summary": "A plan for your teams to configure, by quotation.",
        "features": [
          "Multiple numbers or teams",
          "Scope and volumes agreed by quotation",
          "Access and permissions to configure",
          "Support set by contract"
        ]
      }
    },
    "noteTitle": "Before you pay",
    "note": "The subscriptions above are self-service plans. Custom agent creation and CRM integration are separate services, not included in the monthly price. These plans are for businesses. We verify the company before activation. Monthly billing starts when you pay through Stripe. The agent is not activated immediately: we first validate the number, access and workflow. Meta WhatsApp fees, third-party services and extra work are quoted separately before your approval.",
    "helpTitle": "Not sure which plan fits?",
    "help": "A free 30-minute consultation helps define your first workflow and check the connections you need.",
    "helpCta": "Book a free consultation",
    "setup": {
      "tag": "Separate service · Custom build",
      "title": "Custom WhatsApp AI agent creation and CRM integration",
      "description": "We create and configure your agent around your business needs, with the CRM connections and tools agreed together.",
      "unit": "One-time payment",
      "note": "This service is separate from the monthly subscription. CRM, connections and scope are agreed before work starts. Subscriptions and third-party fees remain separate.",
      "cta": "Discuss my custom project",
      "features": [
        "Create and configure your WhatsApp AI agent",
        "CRM integration and agreed tool connections",
        "Business workflows, qualification and handoff rules",
        "Functional testing and launch"
      ]
    }
  },
  "de": {
    "title": "Preise WhatsApp-KI-Agent | Agentic Whatsup",
    "description": "Abonnements zum eigenständigen Erstellen Ihres WhatsApp-KI-Agenten. Individuelle Erstellung und CRM-Integration separat für 4.000 €.",
    "eyebrow": "WhatsApp-KI-Agent selbst erstellen",
    "heading": "Erstellen Sie Ihren WhatsApp-KI-Agenten selbst.",
    "intro": "Wählen Sie ein Abonnement und konfigurieren Sie Ihren Agenten selbst. Wir sollen die Erstellung und Anbindungen übernehmen? Diese individuelle Leistung ist separat für einmalig 4.000 € erhältlich.",
    "tax": "zzgl. Steuern / Monat",
    "from": "ab",
    "popular": "Empfohlen",
    "pay": "Mit Stripe bezahlen",
    "talk": "Angebot besprechen",
    "quote": "Angebot anfordern",
    "plans": {
      "starter": {
        "name": "Starter",
        "summary": "Ihr erster WhatsApp-KI-Agent zum Selbsterstellen.",
        "features": [
          "1 Agent und 1 WhatsApp-Nummer",
          "1 Ablauf für Antworten und Qualifizierung zum Konfigurieren",
          "Ihre Werkzeuge selbst verbinden",
          "Übergaberegeln selbst festlegen"
        ]
      },
      "pro": {
        "name": "Pro",
        "summary": "Mehrere WhatsApp-Abläufe selbst konfigurieren.",
        "features": [
          "Mehrere Geschäftsabläufe zum Konfigurieren",
          "CRM- und Kalenderanbindungen selbst einrichten",
          "Sprach- und Bildeinstellungen im vereinbarten Umfang",
          "Übergaberegeln und Anpassungen selbst verwalten"
        ]
      },
      "enterprise": {
        "name": "Enterprise",
        "summary": "Ein Angebot zur Konfiguration für Ihre Teams.",
        "features": [
          "Mehrere Nummern oder Teams",
          "Umfang und Volumen laut Angebot",
          "Zugriffe und Rechte zum Konfigurieren",
          "Support laut Vertrag"
        ]
      }
    },
    "noteTitle": "Vor der Zahlung",
    "note": "Die oben genannten Abonnements sind zur eigenständigen Erstellung und Konfiguration bestimmt. Individuelle Erstellung und CRM-Integration sind separate Leistungen und nicht im Monatspreis enthalten. Diese Angebote richten sich an Unternehmen. Wir prüfen das Unternehmen vor der Aktivierung. Die monatliche Abrechnung beginnt mit der Stripe-Zahlung. Der Agent wird nicht sofort aktiviert: Zuerst prüfen wir Nummer, Zugänge und Ablauf. Meta-Nachrichten, Drittanbieter und zusätzliche Arbeiten werden vor Ihrer Zustimmung separat angeboten.",
    "helpTitle": "Welche Option passt zu Ihnen?",
    "help": "In einem kostenlosen 30-minütigen Gespräch legen wir den ersten Ablauf fest und prüfen die nötigen Anbindungen.",
    "helpCta": "Kostenloses Gespräch buchen",
    "setup": {
      "tag": "Separate Leistung · Individuell",
      "title": "Individuelle Erstellung Ihres WhatsApp-KI-Agenten und CRM-Integration",
      "description": "Wir erstellen und konfigurieren Ihren Agenten nach Ihren Geschäftsanforderungen mit den gemeinsam vereinbarten CRM-Anbindungen und Werkzeugen.",
      "unit": "Einmalige Zahlung",
      "note": "Diese Leistung ist vom monatlichen Abonnement getrennt. CRM, Anbindungen und Umfang werden vor Beginn vereinbart. Abonnements und Drittanbietergebühren bleiben separat.",
      "cta": "Individuelles Projekt besprechen",
      "features": [
        "Erstellung und Konfiguration Ihres WhatsApp-KI-Agenten",
        "CRM-Integration und vereinbarte Anbindungen",
        "Geschäftsabläufe, Qualifizierung und Übergaberegeln",
        "Funktionstests und Inbetriebnahme"
      ]
    }
  },
  "nl": {
    "title": "Prijzen WhatsApp AI-agent | Agentic Whatsup",
    "description": "Abonnementen om zelf je WhatsApp AI-agent te bouwen. Maatwerk en CRM-integratie zijn apart beschikbaar voor €4.000.",
    "eyebrow": "Zelf je WhatsApp AI-agent bouwen",
    "heading": "Bouw zelf je WhatsApp AI-agent.",
    "intro": "Kies een abonnement en configureer zelf je agent. Wil je de bouw en koppelingen aan ons overlaten? De maatwerkdienst is apart beschikbaar voor eenmalig €4.000.",
    "tax": "excl. btw / maand",
    "from": "vanaf",
    "popular": "Aanbevolen",
    "pay": "Betaal met Stripe",
    "talk": "Bespreek dit pakket",
    "quote": "Vraag een offerte aan",
    "plans": {
      "starter": {
        "name": "Starter",
        "summary": "Je eerste WhatsApp AI-agent, door jou gebouwd.",
        "features": [
          "1 agent en 1 WhatsApp-nummer",
          "1 stroom voor antwoorden en kwalificatie om in te stellen",
          "Koppel zelf je tools",
          "Stel zelf overdrachtsregels in"
        ]
      },
      "pro": {
        "name": "Pro",
        "summary": "Meerdere WhatsApp-processen om zelf in te stellen.",
        "features": [
          "Meerdere bedrijfsprocessen om te configureren",
          "CRM- en agendakoppelingen zelf instellen",
          "Spraak- en beeldinstellingen binnen de afgesproken scope",
          "Beheer zelf overdrachtsregels en aanpassingen"
        ]
      },
      "enterprise": {
        "name": "Enterprise",
        "summary": "Een pakket voor je teams om zelf in te stellen.",
        "features": [
          "Meerdere nummers of teams",
          "Scope en volumes op offerte",
          "Toegang en rechten zelf configureren",
          "Support volgens contract"
        ]
      }
    },
    "noteTitle": "Voor je betaalt",
    "note": "De bovenstaande abonnementen zijn bedoeld om je agent zelf te bouwen en configureren. Maatwerk en CRM-integratie zijn afzonderlijke diensten, niet inbegrepen in de maandprijs. Deze pakketten zijn voor bedrijven. We controleren het bedrijf voor activering. De maandelijkse facturatie begint bij de Stripe-betaling. De agent wordt niet direct geactiveerd: eerst controleren we nummer, toegang en werkwijze. Meta-berichten, diensten van derden en extra werk worden apart geoffreerd voor jouw akkoord.",
    "helpTitle": "Welk pakket past bij jou?",
    "help": "In een gratis gesprek van 30 minuten bepalen we de eerste werkwijze en bekijken we de benodigde koppelingen.",
    "helpCta": "Boek een gratis gesprek",
    "setup": {
      "tag": "Afzonderlijke dienst · Maatwerk",
      "title": "Maatwerk voor je WhatsApp AI-agent en CRM-integratie",
      "description": "Wij bouwen en configureren je agent voor jouw bedrijfsbehoeften, met de samen afgesproken CRM-koppelingen en tools.",
      "unit": "Eenmalige betaling",
      "note": "Deze dienst staat los van het maandabonnement. CRM, koppelingen en scope worden vooraf afgesproken. Abonnementen en kosten van derden blijven apart.",
      "cta": "Bespreek mijn maatwerkproject",
      "features": [
        "Bouw en configuratie van je WhatsApp AI-agent",
        "CRM-integratie en afgesproken toolkoppelingen",
        "Bedrijfsprocessen, kwalificatie en overdrachtsregels",
        "Functionele tests en ingebruikname"
      ]
    }
  }
} satisfies Record<Locale, {
  title: string; description: string; eyebrow: string; heading: string; intro: string;
  tax: string; from: string; popular: string; pay: string; talk: string; quote: string;
  plans: Record<Tier, { name: string; summary: string; features: string[] }>;
  setup: { tag:string; title:string; description:string; unit:string; note:string; cta:string; features:string[] };
  noteTitle: string; note: string; helpTitle: string; help: string; helpCta: string;
}>;

function localeOf(value: string): Locale {
  return locales.includes(value as Locale) ? value as Locale : "fr";
}

function paymentLink(tier: "starter" | "pro"): string | null {
  const value = tier === "starter" ? process.env.STRIPE_PAYMENT_LINK_STARTER : process.env.STRIPE_PAYMENT_LINK_PRO;
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "buy.stripe.com" ? url.toString() : null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = localeOf((await params).locale);
  const t = copy[locale];
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: {
      canonical: baseUrl + "/" + locale + "/tarifs",
      languages: Object.fromEntries([...locales.map((language) => [language, baseUrl + "/" + language + "/tarifs"]), ["x-default", baseUrl + "/fr/tarifs"]]),
    },
  };
}

export default async function TarifsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = localeOf((await params).locale);
  const t = copy[locale];
  const checkoutLinks = { starter: "/" + locale + "/paiement?plan=starter", pro: "/" + locale + "/paiement?plan=pro" };

  return (
    <div className="w65-pricing bg-bg text-white">
      <section className="relative overflow-hidden border-b border-surface-2 px-4 pb-16 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,211,102,0.12),transparent_55%)]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-wa/30 bg-wa/10 px-4 py-2 text-sm font-semibold text-wa"><MessageCircle size={16} aria-hidden="true" />{t.eyebrow}</p>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{t.heading}</h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">{t.intro}</p>
        </div>
      </section>

      <section className="px-4 py-16" aria-label={t.eyebrow}>
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {tiers.map((tier) => {
            const plan = t.plans[tier];
            const featured = tier === "pro";
            const link = tier === "enterprise" ? null : checkoutLinks[tier];
            const href = link || "/" + locale + "/contact";
            const cta = tier === "enterprise" ? t.quote : link ? t.pay : t.talk;
            return (
              <article key={tier} className={"relative flex flex-col rounded-3xl border p-7 sm:p-8 " + (featured ? "border-wa/60 bg-wa/5 shadow-xl shadow-wa/5" : "border-slate-700 bg-surface")}>
                {featured && <span className="absolute -top-3 left-7 rounded-full bg-wa px-4 py-1 text-xs font-bold text-bg">{t.popular}</span>}
                <h2 className="text-2xl font-bold">{plan.name}</h2>
                <p className="mt-2 min-h-12 text-slate-300">{plan.summary}</p>
                <div className="mt-7 border-b border-slate-700 pb-7">
                  {tier === "enterprise" && <span className="mr-2 text-sm text-slate-300">{t.from}</span>}
                  <span className="text-4xl font-bold tracking-tight">{prices[tier]}</span>
                  <span className="ml-2 text-sm text-slate-300">{t.tax}</span>
                </div>
                <ul className="my-7 flex-1 space-y-4">
                  {plan.features.map((feature) => <li key={feature} className="flex gap-3 leading-relaxed text-slate-200"><Check className="mt-1 shrink-0 text-wa" size={18} aria-hidden="true" /><span>{feature}</span></li>)}
                </ul>
                <a href={href} rel={link ? "noopener noreferrer" : undefined} className={"inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-center font-bold transition-colors focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-wa " + (featured ? "bg-wa text-bg hover:bg-wa-hover" : "border border-slate-500 text-white hover:border-wa hover:text-wa")}>{cta}{link ? <CreditCard size={18} aria-hidden="true" /> : <ArrowRight size={18} aria-hidden="true" />}</a>
              </article>
            );
          })}
        </div>
      </section>

      <section id="creation-sur-mesure" className="w65-setup px-4 pb-16" aria-labelledby="custom-setup-title">
        <article className="mx-auto max-w-7xl rounded-3xl border border-wa/40 bg-wa/5 p-6 sm:p-10">
          <div className="w65-setup-head">
            <div><p className="mb-3 text-sm font-semibold text-wa">{t.setup.tag}</p><h2 id="custom-setup-title" className="text-2xl font-bold sm:text-3xl">{t.setup.title}</h2><p className="mt-4 max-w-2xl leading-relaxed text-slate-300">{t.setup.description}</p></div>
            <div className="w65-setup-price"><strong>4 000 €</strong><span>{t.setup.unit}</span></div>
          </div>
          <ul className="w65-setup-features">{t.setup.features.map(feature=><li key={feature}><Check size={18} aria-hidden="true"/><span>{feature}</span></li>)}</ul>
          <div className="w65-setup-bottom"><p>{t.setup.note}</p><div className="flex flex-col gap-2 sm:shrink-0"><Link href={"/"+locale+"/paiement?plan=setup"} className="w65-setup-cta">{({fr:"Payer 4 000 €",en:"Pay €4,000",de:"4.000 € bezahlen",nl:"€4.000 betalen"})[locale]}<CreditCard size={18} aria-hidden="true"/></Link><Link href={"/"+locale+"/contact?offre=creation-sur-mesure"} className="flex min-h-11 items-center justify-center text-center text-sm text-wa underline underline-offset-4">{t.setup.cta}</Link></div></div>
        </article>
      </section>

      <section className="border-y border-wa/20 bg-wa/5 px-4 py-14" aria-labelledby="pricing-note">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:gap-6">
          <ShieldCheck size={32} className="shrink-0 text-wa" aria-hidden="true" />
          <div><h2 id="pricing-note" className="text-2xl font-bold">{t.noteTitle}</h2><p className="mt-3 leading-relaxed text-slate-300">{t.note}</p></div>
        </div>
      </section>

      <section className="bg-surface px-4 py-16 text-center" aria-labelledby="pricing-help">
        <div className="mx-auto max-w-3xl">
          <h2 id="pricing-help" className="text-3xl font-bold">{t.helpTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">{t.help}</p>
          <Link href={"/" + locale + "/contact"} className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-wa px-7 py-3 font-bold text-bg transition-colors hover:bg-wa-hover focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-wa">{t.helpCta}<ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
