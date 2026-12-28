import Link from "next/link";
import { Page } from "@/components/Page";
import { AuthForm } from "@/components/AuthForm";
export default function P(){return <Page titre="Vérifier mon numéro"><AuthForm action="verifierOtp" bouton="Vérifier le code" champs={[{"name":"code","label":"Code reçu par SMS","type":"text","auto":"one-time-code"}]}/></Page>}
