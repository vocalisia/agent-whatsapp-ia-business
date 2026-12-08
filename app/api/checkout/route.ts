import { NextRequest } from 'next/server'
import { stripeRequest } from '@/lib/embedded-stripe'
export const runtime='nodejs'
const PRICES={starter:'price_1UKaTTEi8dBmDswpgtkGO8AP',pro:'price_1UKaTfEi8dBmDswpDyKE5igQ'}
export async function POST(req:NextRequest){
 if(req.headers.get('origin')&&req.headers.get('origin')!==req.nextUrl.origin)return Response.json({error:'Invalid origin'},{status:403})
 try{
  const body=await req.json(),plan=body.plan as keyof typeof PRICES | 'setup'
  if(plan!=='setup'&&!Object.prototype.hasOwnProperty.call(PRICES,plan))return Response.json({error:'Invalid plan'},{status:400})
  const locale=['fr','en','de','nl'].includes(body.locale)?body.locale:'fr'
  if(!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)return Response.json({error:'Payment unavailable'},{status:503})
  if(plan==='setup'){
   const params=new URLSearchParams({mode:'payment',ui_mode:'embedded_page',integration_identifier:'agentic-whatsup-custom-setup-rytjhkqn',redirect_on_completion:'if_required',return_url:req.nextUrl.origin+'/'+locale+'/paiement?session_id={CHECKOUT_SESSION_ID}',locale,
    'line_items[0][price_data][currency]':'eur','line_items[0][price_data][unit_amount]':'400000','line_items[0][price_data][product_data][name]':'Création sur mesure agent IA WhatsApp et intégration CRM','line_items[0][price_data][product_data][description]':'Création et configuration de votre agent, intégration CRM et outils convenus. Prestation distincte de l’abonnement mensuel.','line_items[0][quantity]':'1',
    billing_address_collection:'required','phone_number_collection[enabled]':'true','tax_id_collection[enabled]':'true','automatic_tax[enabled]':'false',
    'metadata[site]':'agentic-whatsup.com','metadata[plan]':'setup','metadata[locale]':locale,'metadata[offer_version]':'custom-setup-4000-v1',
    'payment_intent_data[metadata][site]':'agentic-whatsup.com','payment_intent_data[metadata][plan]':'setup',
    'custom_fields[0][key]':'companyname','custom_fields[0][label][type]':'custom','custom_fields[0][label][custom]':'Nom legal de l’entreprise','custom_fields[0][type]':'text','custom_fields[0][text][minimum_length]':'2','custom_fields[0][text][maximum_length]':'100'})
   const session=await stripeRequest('/checkout/sessions',params)
   if(!session.client_secret)throw Error('Payment unavailable')
   return Response.json({sessionId:session.id,clientSecret:session.client_secret,publishableKey:process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY},{headers:{'Cache-Control':'no-store'}})
  }
  const params=new URLSearchParams({mode:'subscription',ui_mode:'embedded_page',integration_identifier:'agentic-whatsup-embedded-kmvqntsp',redirect_on_completion:'if_required',return_url:req.nextUrl.origin+'/'+locale+'/paiement?session_id={CHECKOUT_SESSION_ID}',locale,'line_items[0][price]':PRICES[plan],'line_items[0][quantity]':'1',billing_address_collection:'required','phone_number_collection[enabled]':'true','tax_id_collection[enabled]':'true','automatic_tax[enabled]':'false','metadata[site]':'agentic-whatsup.com','metadata[plan]':plan,'metadata[locale]':locale,'metadata[offer_version]':'2026-09-28','subscription_data[metadata][site]':'agentic-whatsup.com','subscription_data[metadata][plan]':plan,'subscription_data[description]':'Agentic Whatsup '+(plan==='pro'?'Pro':'Starter')+' - abonnement mensuel B2B','custom_fields[0][key]':'companyname','custom_fields[0][label][type]':'custom','custom_fields[0][label][custom]':'Nom legal de l’entreprise','custom_fields[0][type]':'text','custom_fields[0][text][minimum_length]':'2','custom_fields[0][text][maximum_length]':'100'})
  const session=await stripeRequest('/checkout/sessions',params)
  if(!session.client_secret)throw Error('Payment unavailable')
  return Response.json({sessionId:session.id,clientSecret:session.client_secret,publishableKey:process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY},{headers:{'Cache-Control':'no-store'}})
 }catch{return Response.json({error:'Le paiement est temporairement indisponible. Veuillez réessayer.'},{status:503})}
}
