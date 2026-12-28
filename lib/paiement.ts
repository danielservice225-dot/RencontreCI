import { passes } from "./passes";
// À brancher sur Supabase (serveur). Tant que ce n'est pas fait, aucun paiement ne démarre.
export async function creerTransaction(_req:Request,_pass:keyof typeof passes):Promise<{ref:string;email:string;nom:string}>{throw new Error("Le paiement n’est pas encore disponible.")}
export async function lierSession(_ref:string,_session:string):Promise<void>{throw new Error("Base non connectée")}
// Retrouver la transaction, comparer le montant, ignorer si déjà traitée (atomique), puis activer le pass.
export async function confirmer(_paiement:Record<string,unknown>):Promise<void>{throw new Error("Base non connectée")}
export async function saspay(chemin:string,corps?:object,cle?:string){
 const {SASPAY_API_KEY:k,SASPAY_BASE_URL:base}=process.env;
 if(!k||!base)throw new Error("SasPay non configuré.");
 const r=await fetch(base+chemin,{method:corps?"POST":"GET",headers:{Authorization:"Bearer "+k,"Content-Type":"application/json",...(cle&&{"Idempotency-Key":cle})},body:corps&&JSON.stringify(corps),signal:AbortSignal.timeout(30000)});
 const j=await r.json();if(!r.ok)throw new Error("SasPay a refusé la demande.");
 return j.data??j;
}
