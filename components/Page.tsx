import Link from "next/link";
const liens=[["/about","À propos"],["/how-it-works","Fonctionnement"],["/pricing","Tarifs"],["/safety","Sécurité"],["/contact","Contact"],["/terms","Conditions"],["/privacy","Confidentialité"],["/login","Se connecter"],["/register","Créer mon compte"]];
export function Page({titre,children}:{titre:string;children:React.ReactNode}){return <>
<header className="bg-prune px-5 py-4 text-ivoire"><Link href="/" className="font-semibold">RENCONTRE CI</Link></header>
<main className="mx-auto max-w-2xl space-y-5 px-5 py-12"><h1 className="text-3xl">{titre}</h1>{children}</main>
<footer className="bg-prune px-5 py-8 text-rose"><nav className="mx-auto flex max-w-2xl flex-wrap gap-x-5 gap-y-3">{liens.map(([h,t])=><Link key={h} href={h}>{t}</Link>)}</nav></footer></>}
