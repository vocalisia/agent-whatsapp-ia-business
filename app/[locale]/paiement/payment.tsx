'use client'
import {useEffect,useRef,useState} from 'react'
import Script from 'next/script'
type Checkout={mount:(node:HTMLElement)=>void;destroy:()=>void}
type StripeClient={createEmbeddedCheckoutPage:(options:{clientSecret:string;onComplete:()=>void})=>Promise<Checkout>}
const texts:Record<string,{title:string;back:string;loading:string;error:string;paid:string;pending:string;note:string}>= {
 fr:{title:'Paiement sécurisé',back:'Revenir aux offres',loading:'Chargement du paiement…',error:'Le paiement ne peut pas être chargé. Veuillez revenir aux offres et réessayer.',paid:'Paiement confirmé',pending:'Paiement en cours de traitement.',note:'La mise en service reste soumise à la vérification de votre entreprise, du numéro et du scénario.'},
 en:{title:'Secure payment',back:'Back to plans',loading:'Loading payment…',error:'Payment could not load. Return to plans and try again.',paid:'Payment confirmed',pending:'Payment is processing.',note:'Activation remains subject to checks of your company, number and workflow.'},
 de:{title:'Sicher bezahlen',back:'Zurück zu den Angeboten',loading:'Zahlung wird geladen…',error:'Die Zahlung konnte nicht geladen werden. Bitte versuchen Sie es erneut.',paid:'Zahlung bestätigt',pending:'Die Zahlung wird verarbeitet.',note:'Die Aktivierung erfolgt nach Prüfung Ihres Unternehmens, Ihrer Nummer und des Ablaufs.'},
 nl:{title:'Veilig betalen',back:'Terug naar de abonnementen',loading:'Betaling laden…',error:'De betaling kon niet worden geladen. Ga terug en probeer het opnieuw.',paid:'Betaling bevestigd',pending:'De betaling wordt verwerkt.',note:'Activering volgt na controle van uw bedrijf, nummer en werkwijze.'}}
export default function Payment({locale,plan,sessionId}:{locale:string;plan?:string;sessionId?:string}){
 const t=texts[locale],target=useRef<HTMLDivElement>(null),[ready,setReady]=useState(false),[state,setState]=useState<'loading'|'form'|'paid'|'pending'|'error'>('loading')
 useEffect(()=>{if(!ready)return;let disposed=false,checkout:Checkout|undefined;const controller=new AbortController()
 async function load(){try{
  const response=sessionId?await fetch('/api/checkout/status?session_id='+encodeURIComponent(sessionId),{cache:'no-store',signal:controller.signal}):await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({plan,locale}),signal:controller.signal})
  const session=await response.json();if(!response.ok||session.expired)throw Error();if(disposed)return
  if(session.paid){setState('paid');return}if(session.pending){setState('pending');return}if(!session.clientSecret||!session.publishableKey)throw Error()
  checkout=await (window as unknown as {Stripe:(key:string)=>StripeClient}).Stripe(session.publishableKey).createEmbeddedCheckoutPage({clientSecret:session.clientSecret,onComplete:async()=>{try{const response=await fetch('/api/checkout/status?session_id='+encodeURIComponent(session.sessionId),{cache:'no-store'});const status=await response.json();if(!disposed)setState(response.ok&&status.paid?'paid':'pending')}catch{if(!disposed)setState('pending')}}})
  if(disposed){checkout.destroy();return}if(target.current)checkout.mount(target.current);setState('form')
 }catch{if(!disposed)setState('error')}}void load();return()=>{disposed=true;controller.abort();checkout?.destroy()}
 },[ready,sessionId,plan,locale])
 return <main className="mx-auto w-full min-w-0 max-w-6xl px-4 py-16 sm:py-24"><Script src="https://js.stripe.com/dahlia/stripe.js" onReady={()=>setReady(true)} onError={()=>setState('error')}/><h1 className="mb-6 text-3xl font-bold">{t.title}</h1>
 {state==='loading'&&<p role="status">{t.loading}</p>}{state==='error'&&<p role="alert">{t.error}</p>}{state==='paid'&&<section role="status"><h2>{t.paid}</h2><p>{t.note}</p></section>}{state==='pending'&&<p role="status">{t.pending}</p>}<div ref={target} className="min-w-0 w-full"/><a className="mt-6 inline-flex min-h-12 items-center text-wa underline" href={'/'+locale+'/tarifs'}>{t.back}</a></main>
}
