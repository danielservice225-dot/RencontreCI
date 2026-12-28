import { createHmac,timingSafeEqual } from "node:crypto";
export function signatureValide(corps:string,sig:string,ts:string,secret:string,maintenant=Date.now()/1000){
 if(!secret||!ts||Math.abs(maintenant-Number(ts))>300||!Number.isFinite(Number(ts)))return false;
 const a=Buffer.from(createHmac("sha256",secret).update(`${ts}.${corps}`).digest("hex")),b=Buffer.from(sig);
 return a.length===b.length&&timingSafeEqual(a,b);
}
// Limite en mémoire : sur Vercel, chaque instance a son compteur. Prévoir un stockage partagé.
const essais=new Map<string,number[]>();
export function autorise(cle:string,max=5,fenetreMs=60000,t=Date.now()){
 const l=(essais.get(cle)??[]).filter(x=>t-x<fenetreMs);if(l.length>=max)return false;
 essais.set(cle,[...l,t]);return true;
}
// Signale pour examen humain ; ne bannit personne.
export const suspect=(texte:string)=>/(https?:\/\/|www\.|western union|recharge|code reçu|envoie.{0,15}argent)/i.test(texte);
