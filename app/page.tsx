import Image from "next/image";
import { Button } from "@/components/Button";
const atouts=[["Des profils contrôlés","La vérification du téléphone et des photos est prévue. Chaque badge indiquera le contrôle réellement effectué."],["Votre discrétion","Votre position exacte restera privée. Vous pourrez masquer votre profil ou bloquer un membre."],["La sécurité gratuite","Bloquer, signaler et supprimer son compte ne sera jamais payant."]];
const passes=[["Pass 24 heures","500 FCFA"],["Pass 7 jours","2 000 FCFA"],["Pass 30 jours","5 000 FCFA"]];
const faq=[["Qui peut s’inscrire ?","Les personnes majeures, à partir de 18 ans."],["Les abonnements se renouvellent-ils seuls ?","Aucun débit automatique sans votre accord explicite."],["Les inscriptions sont-elles ouvertes ?","Pas encore. La plateforme est en cours de construction."]];
const box="mx-auto max-w-5xl px-5";
export default function Home(){return <>
<header className="bg-prune text-ivoire">
 <nav className={`${box} flex flex-wrap items-center justify-between gap-3 py-4`}><a href="/" aria-label="Rencontre CI — accueil" className="inline-flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose"><Image src="/icon-192.png" alt="Logo Rencontre CI" width={44} height={44} priority className="h-11 w-11 rounded-xl object-contain shadow-md" /><strong className="tracking-wide">RENCONTRE CI</strong></a>
  <div className="flex gap-5"><a href="#confiance">Confiance</a><a href="#tarifs">Tarifs</a><a href="#faq">Questions</a></div></nav>
 <div className={`${box} grid items-center gap-12 py-14 sm:py-20 md:grid-cols-2`}>
  <div>
   <h1 className="max-w-2xl text-4xl sm:text-6xl">Des rencontres authentiques, en toute confiance.</h1>
   <p className="mt-5 max-w-lg text-rose">Pour des personnes majeures qui cherchent une relation sincère, d’abord à Abidjan.</p>
   <div className="mt-8"><Button href="/register" variant="gold">Créer mon compte</Button></div>
  </div>
  <div className="w-full">
   <Image src="/con.webp" alt="Illustration de rencontres authentiques pour Rencontre CI" width={1344} height={756} priority className="h-auto w-full rounded-3xl object-cover shadow-xl" />
  </div>
 </div></header>
<main>
 <section id="confiance" className={`${box} grid gap-10 py-20 md:grid-cols-3`}>{atouts.map(([t,d])=><div key={t}><h2 className="text-2xl text-bordeaux">{t}</h2><p className="mt-3">{d}</p></div>)}</section>
 <section id="tarifs" className="bg-rose/20 py-20"><div className={box}><h2 className="text-3xl">Abonnements prévus</h2>
  <ul className="mt-6">{passes.map(([n,p])=><li key={n} className="flex justify-between gap-4 py-3 text-lg"><span>{n}</span><strong>{p}</strong></li>)}</ul></div></section>
 <section id="faq" className={`${box} grid items-center gap-10 py-20 md:grid-cols-2`}>
  <div>
   <Image src="/ajoute.webp" alt="Illustration de la section Questions fréquentes de Rencontre CI" width={1344} height={756} loading="lazy" className="h-auto w-full rounded-2xl object-cover shadow-md" />
  </div>
  <div>
   <h2 className="text-3xl">Questions fréquentes</h2>
   <div className="mt-6">{faq.map(([q,r])=><details key={q} className="border-b border-bordeaux/10 py-3"><summary className="cursor-pointer font-semibold">{q}</summary><p className="pt-2">{r}</p></details>)}</div>
  </div>
 </section>
</main>
<footer className="bg-prune py-10 text-rose"><p className={box}>Rencontre CI, Côte d’Ivoire. Réservé aux 18 ans et plus.</p><nav className={box+" mt-4 flex flex-wrap gap-5"}>{[["/about","À propos"],["/how-it-works","Fonctionnement"],["/safety","Sécurité"],["/contact","Contact"],["/terms","Conditions"],["/privacy","Confidentialité"],["/login","Se connecter"]].map(([h,t])=><a key={h} href={h}>{t}</a>)}</nav></footer>
</>}
