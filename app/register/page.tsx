import Link from "next/link";
import { Page } from "@/components/Page";
import { GoogleAuthButton } from "@/components/GoogleAuthButton";

export default function RegisterPage() {
  return (
    <Page titre="Créer mon compte">
      <p className="text-prune/80">Crée ton compte Rencontre CI en toute simplicité avec ton compte Google.</p>
      <GoogleAuthButton label="Créer mon compte avec Google" />
      <p className="text-sm text-prune/70">En continuant, tu acceptes nos <Link className="underline" href="/terms">conditions générales</Link>. Rencontre CI est réservé aux personnes majeures.</p>
      <p className="text-sm"><Link className="underline" href="/login">J’ai déjà un compte</Link></p>
    </Page>
  );
}
