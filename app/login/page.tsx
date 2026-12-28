import Link from "next/link";
import { Page } from "@/components/Page";
import { AuthForm } from "@/components/AuthForm";
export default function P(){return <Page titre="Se connecter"><AuthForm action="connecter" bouton="Se connecter" champs={[{"name":"email","label":"Adresse email","type":"email","auto":"email"},{"name":"motdepasse","label":"Mot de passe","type":"password","auto":"current-password"}]}/><p className="mt-3"><Link className="underline" href="/login/email-otp">Recevoir un code de connexion par e-mail</Link></p><p><Link className="underline" href="/forgot-password">Mot de passe oublié</Link></p></Page>}
