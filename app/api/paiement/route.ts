import { saspay,creerTransaction,lierSession } from "@/lib/paiement";
import { passes } from "@/lib/passes";
import { autorise } from "@/lib/securite";
export async function POST(req:Request){
 if(!autorise("paie:"+(req.headers.get("x-forwarded-for")??"?")))return Response.json({erreur:"Trop de tentatives. Patientez une minute."},{status:429});
 try{const {pass}=await req.json();
  if(!Object.hasOwn(passes,pass))return Response.json({erreur:"Formule inconnue."},{status:400});
  const p=passes[pass as keyof typeof passes];const t=await creerTransaction(req,pass);
  const s=await saspay("/checkout-sessions/",{amount:p.prix+".00",currency:"XOF",description:p.nom,customer_email:t.email,customer_name:t.nom,return_url:process.env.APP_URL+"/subscription"},t.ref);
  await lierSession(t.ref,s.id);
  return Response.json({url:s.checkout_url});
 }catch(e){return Response.json({erreur:(e as Error).message},{status:503})}
}
