import Link from "next/link";
import { Page } from "@/components/Page";
import { GoogleAuthButton } from "@/components/GoogleAuthButton";

export default function LoginPage() {
  return (
    <Page titre="Se connecter">
      <p className="text-prune/80">Retrouve tes rencontres et continue ton expérience sur Rencontre CI.</p>
      <GoogleAuthButton label="Continuer avec Google" />
      <p className="text-sm text-prune/70">La connexion et la création de compte se font uniquement avec Google.</p>
      <p className="mt-3 text-sm"><Link className="underline" href="/register">Découvrir la création de compte</Link></p>
    </Page>
  );
}
