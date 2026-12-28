"use client";
import { useState } from "react";
import { passes } from "@/lib/passes";
import { btn } from "@/components/ui";
export default function P(){const [msg,setMsg]=useState("");
 async function payer(pass:string){const r=await fetch("/api/paiement",{method:"POST",body:JSON.stringify({pass})}).then(r=>r.json()).catch(()=>({erreur:"Connexion impossible."}));if(r.url)location.href=r.url;else setMsg(r.erreur)}
 return <><h1 className="mb-3 text-3xl">Abonnement</h1><p className="mb-5">Paiement unique, sans renouvellement automatique.</p>{Object.entries(passes).map(([k,p])=><button key={k} onClick={()=>payer(k)} className={btn+" mb-3"}>{p.nom} : {p.prix} FCFA</button>)}<p role="alert">{msg}</p></>}
