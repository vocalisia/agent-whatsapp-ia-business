const CONTEXT='acct_1SKLI2Ei8dBmDswp'
export async function stripeRequest(endpoint:string,params?:URLSearchParams){
 const key=process.env.STRIPE_SECRET_KEY
 if(!key||process.env.STRIPE_CONTEXT!==CONTEXT)throw Error('Payment unavailable')
 const response=await fetch('https://api.stripe.com/v1'+endpoint,{method:params?'POST':'GET',headers:{Authorization:'Bearer '+key,'Stripe-Context':CONTEXT,'Stripe-Version':'2026-03-25.dahlia',...(params?{'Content-Type':'application/x-www-form-urlencoded'}:{})},...(params?{body:params.toString()}:{}),cache:'no-store',signal:AbortSignal.timeout(25000)})
 const result=await response.json()
 if(!response.ok)throw Error('Payment provider unavailable')
 return result
}
