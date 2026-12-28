import Link from "next/link";
import { Page } from "@/components/Page";
import { AuthForm } from "@/components/AuthForm";
export default function P(){return <Page titre="Mot de passe oublié"><AuthForm action="reinitialiser" bouton="Recevoir le lien" champs={[{"name":"email","label":"Adresse email","type":"email","auto":"email"}]}/></Page>}
