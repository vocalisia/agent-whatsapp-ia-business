import Payment from './payment'
export const metadata={title:'Paiement sécurisé — Agentic Whatsup',robots:{index:false,follow:false}}
export default async function Page({params,searchParams}:{params:Promise<{locale:string}>;searchParams:Promise<{plan?:string;session_id?:string}>}){
 const {locale}=await params,query=await searchParams
 return <Payment locale={['fr','en','de','nl'].includes(locale)?locale:'fr'} plan={query.plan} sessionId={query.session_id}/>
}
