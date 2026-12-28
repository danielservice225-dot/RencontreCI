import { saspay,confirmer } from "@/lib/paiement";
import { signatureValide } from "@/lib/securite";
export async function POST(req:Request){
 const corps=await req.text();
 if(!signatureValide(corps,req.headers.get("x-webhook-signature")??"",req.headers.get("x-webhook-timestamp")??"",process.env.SASPAY_WEBHOOK_SECRET??""))return new Response(null,{status:401});
 try{const e=JSON.parse(corps);const id=e.data?.id; // à confirmer avec un webhook de test
  if(typeof id==="string"){const v=await saspay(`/payments/${encodeURIComponent(id)}/verify/`);if(v.status==="SUCCESS")await confirmer(v)}
  return new Response("OK")}catch{return new Response(null,{status:500})}
}
