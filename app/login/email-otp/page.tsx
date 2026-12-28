import Link from "next/link";
import { Page } from "@/components/Page";
import { AuthForm } from "@/components/AuthForm";

export default function EmailOtpPage() {
  return <Page titre="Connexion par e-mail">
    <p className="mb-4">Saisis l’adresse e-mail associée à ton compte. Nous t’enverrons un code de vérification à usage unique.</p>
    <AuthForm action="envoyerOtpEmail" bouton="Envoyer le code" champs={[
      { name: "email", label: "Adresse e-mail", type: "email", auto: "email" },
    ]} />
    <p className="mt-4"><Link className="underline" href="/login">Retour à la connexion</Link></p>
  </Page>;
}
