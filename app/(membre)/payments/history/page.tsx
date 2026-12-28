"use client";
import { useEffect,useState } from "react";
import { paiements } from "@/lib/data";
export default function P(){const [l,setL]=useState<Awaited<ReturnType<typeof paiements>>>();useEffect(()=>{paiements().then(setL)},[]);
 return <><h1 className="mb-5 text-3xl">Mes paiements</h1>{l?.length===0&&<p>Aucun paiement.</p>}{l?.map(p=><p key={p.id} className="py-3">{p.pass}, {p.montant} FCFA, {p.statut}{p.fin&&`, fin le ${p.fin}`}</p>)}</>}
