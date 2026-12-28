"use client";
import { useState } from "react";
import { enregistrerReglages,supprimerCompte } from "@/lib/data";
import { Champ,btn } from "@/components/ui";
const options=[["masque","Masquer mon profil"],["prive","Mode privé dans la découverte"],["cacherStatut","Cacher mon statut en ligne"],["sansLecture","Désactiver les confirmations de lecture"],["sansNotif","Désactiver les notifications non essentielles"]];
export default function P(){const [msg,setMsg]=useState("");const [sur,setSur]=useState(false);
 const faire=async(f:()=>Promise<void>)=>{try{await f();setMsg("Enregistré.")}catch(e){setMsg((e as Error).message)}};
 return <><h1 className="mb-5 text-3xl">Réglages</h1><form className="space-y-4" onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);faire(()=>enregistrerReglages(d))}}>{options.map(([n,t])=><Champ key={n} n={n} t={t} type="checkbox"/>)}<button className={btn}>Enregistrer</button></form>
 <p role="alert" className="my-4 text-bordeaux">{msg}</p><button className="underline" onClick={()=>sur?faire(supprimerCompte):setSur(true)}>{sur?"Confirmer la suppression définitive":"Supprimer mon compte"}</button></>}
