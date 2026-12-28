import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "@/components/LogoutButton";

export default async function L({ children }: { children: React.ReactNode }) {
  let supabase;
  try {
    supabase = await createClient();
  } catch {
    redirect("/login?error=configuration");
  }
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login");

  return <>
    <main className="mx-auto max-w-md px-5 pb-28 pt-8">
      <div className="mb-5 flex flex-wrap items-center gap-4 text-sm underline">
        <Link href="/notifications">Notifications</Link>
        <Link href="/subscription">Abonnement</Link>
        <Link href="/settings">Réglages</Link>
        <Link href="/security">Sécurité</Link>
        <Link href="/payments/history">Paiements</Link>
        <LogoutButton />
      </div>
      {children}
    </main>
    <nav className="fixed inset-x-0 bottom-0 flex justify-around bg-prune py-4 text-sm text-ivoire">
      {[["/discover","Découvrir"],["/search","Recherche"],["/likes","Likes"],["/matches","Matchs"],["/messages","Messages"],["/profile","Profil"]].map(([href,label]) => <Link key={href} href={href}>{label}</Link>)}
    </nav>
  </>;
}
