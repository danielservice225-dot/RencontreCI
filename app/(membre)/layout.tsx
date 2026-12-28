import Link from "next/link";
export default function L({children}:{children:React.ReactNode}){return <>
<main className="mx-auto max-w-md px-5 pb-28 pt-8"><div className="mb-5 flex flex-wrap gap-4 text-sm underline"><Link href="/notifications">Notifications</Link><Link href="/subscription">Abonnement</Link><Link href="/settings">Réglages</Link><Link href="/security">Sécurité</Link><Link href="/payments/history">Paiements</Link></div>{children}</main>
<nav className="fixed inset-x-0 bottom-0 flex justify-around bg-prune py-4 text-sm text-ivoire">{[["/discover","Découvrir"],["/search","Recherche"],["/likes","Likes"],["/matches","Matchs"],["/messages","Messages"],["/profile","Profil"]].map(([h,t])=><Link key={h} href={h}>{t}</Link>)}</nav></>}
