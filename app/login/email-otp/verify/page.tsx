import Link from "next/link";
import { Page } from "@/components/Page";
import { AuthForm } from "@/components/AuthForm";

export default async function VerifyEmailOtp({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email = "" } = await searchParams;
  return <Page titre="Vérifier le code e-mail">
    <p className="mb-4">Saisis le code reçu à l’adresse {email}.</p>
    <AuthForm action="verifierOtpEmail" bouton="Vérifier le code" champs={[
      { name: "email", label: "Adresse e-mail", type: "email", auto: "email" },
      { name: "code", label: "Code reçu par e-mail", type: "text", auto: "one-time-code", min: 6 },
    ]} />
    <p className="mt-4"><Link className="underline" href="/login/email-otp">Demander un nouveau code</Link></p>
  </Page>;
}
