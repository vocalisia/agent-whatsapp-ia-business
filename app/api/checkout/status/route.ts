import { NextRequest } from 'next/server'
import { stripeRequest } from '@/lib/embedded-stripe'
export const runtime='nodejs'
export async function GET(req:NextRequest){
 const id=req.nextUrl.searchParams.get('session_id')||''
 if(!/^cs_(live|test)_[A-Za-z0-9]+$/.test(id))return Response.json({error:'Invalid session'},{status:400})
 try{
  const session=await stripeRequest('/checkout/sessions/'+id)
  const validSetup=session.mode==='payment'&&session.metadata?.plan==='setup'&&session.amount_total===400000&&session.currency==='eur'
  if(session.metadata?.site!=='agentic-whatsup.com'||(session.mode!=='subscription'&&!validSetup))return Response.json({error:'Session unavailable'},{status:404})
  return Response.json({paid:session.payment_status==='paid',pending:session.status==='complete'&&session.payment_status!=='paid',expired:session.status==='expired',clientSecret:session.status==='open'?session.client_secret:undefined,sessionId:session.id,publishableKey:process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY},{headers:{'Cache-Control':'no-store'}})
 }catch{return Response.json({error:'Session unavailable'},{status:404})}
}
