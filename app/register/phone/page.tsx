import { Page } from "@/components/Page";
import { AuthForm } from "@/components/AuthForm";
export default function P(){return <Page titre="Inscription par téléphone"><AuthForm action="inscrireTelephone" bouton="Recevoir le code" champs={[{name:"telephone",label:"Numéro au format +225",type:"tel",auto:"tel"},{name:"naissance",label:"Date de naissance",type:"date",auto:"bday"},{name:"conditions",label:"J’accepte les conditions générales",type:"checkbox"}]}/></Page>}
