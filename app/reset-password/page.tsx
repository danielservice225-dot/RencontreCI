import { Page } from "@/components/Page";
import { AuthForm } from "@/components/AuthForm";
export default function P(){return <Page titre="Nouveau mot de passe"><AuthForm action="nouveauMotDePasse" bouton="Enregistrer" champs={[{name:"motdepasse",label:"Nouveau mot de passe (8 caractères minimum)",type:"password",auto:"new-password",min:8}]}/></Page>}
