import { Page } from "@/components/Page";
import { AuthForm } from "@/components/AuthForm";

export default async function VerifyPhone({ searchParams }: { searchParams: Promise<{ phone?: string }> }) {
  const { phone = "" } = await searchParams;
  return <Page titre="Vérifier le numéro">
    <p className="mb-4">Saisis le code reçu par SMS sur {phone}.</p>
    <AuthForm action="verifierOtp" bouton="Vérifier le code" champs={[
      { name: "telephone", label: "Numéro de téléphone", type: "tel", auto: "tel" },
      { name: "code", label: "Code reçu par SMS", type: "text", auto: "one-time-code", min: 6 },
    ]} />
  </Page>;
}
