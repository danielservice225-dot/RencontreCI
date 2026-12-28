import Link from "next/link";
import { notFound } from "next/navigation";
import { estAdmin } from "@/lib/admin";
const s:Record<string,string>={users:"Membres",reports:"Signalements",verifications:"Vérifications",payments:"Paiements",subscriptions:"Abonnements",moderation:"Modération",settings:"Paramètres",logs:"Journaux"};
export const dynamic="force-dynamic";
export default async function P({params}:{params:Promise<{section?:string[]}>}){
 if(!await estAdmin())notFound();
 const k=(await params).section?.[0];if(k&&!s[k])notFound();
 return <main className="mx-auto max-w-4xl p-5"><h1 className="text-3xl">{k?s[k]:"Administration"}</h1><nav className="my-5 flex flex-wrap gap-4">{Object.entries(s).map(([h,t])=><Link key={h} href={"/admin/"+h}>{t}</Link>)}</nav><p>Données à brancher.</p></main>}
