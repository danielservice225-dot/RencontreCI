// Points de branchement Supabase. Aucune donnée fictive.
export type Profil={id:string;prenom:string;age:number;ville:string;bio:string;interets:string[];photo?:string;verification?:"telephone"|"profil"};
export type Message={id:string;texte:string;moi:boolean;heure:string;lu:boolean};
const absent=():never=>{throw new Error("Ce service n’est pas encore connecté.")};
export async function profilsADecouvrir():Promise<Profil[]>{return []}
export async function mesMatchs():Promise<Profil[]>{return []}
export async function messages(_id:string):Promise<Message[]>{return []}
export async function reagir(_id:string,_like:boolean):Promise<void>{absent()} // le match se crée côté base
export async function envoyer(_id:string,_texte:string):Promise<void>{absent()}
export async function bloquer(_id:string):Promise<void>{absent()}
export async function signaler(_id:string):Promise<void>{absent()}
export async function enregistrerProfil(_d:FormData):Promise<void>{absent()}
export async function rechercher(_f:FormData):Promise<Profil[]>{return []} // filtrer côté serveur
export async function likesRecus():Promise<Profil[]>{return []} // contrôler l'abonnement côté serveur
export async function notifications():Promise<{id:string;texte:string}[]>{return []}
export async function enregistrerReglages(_d:FormData):Promise<void>{absent()}
export async function supprimerCompte():Promise<void>{absent()}
export async function conversations():Promise<{id:string;prenom:string;dernier:string}[]>{return []}
export async function annulerMatch(_id:string):Promise<void>{absent()}
export async function supprimerConversation(_id:string):Promise<void>{absent()} // suppression locale
export async function paiements():Promise<{id:string;pass:string;montant:number;statut:string;fin?:string}[]>{return []}
export async function deconnecter():Promise<void>{absent()}
