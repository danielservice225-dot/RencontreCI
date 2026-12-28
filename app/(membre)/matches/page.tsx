"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import { Profil,mesMatchs } from "@/lib/data";
export default function P(){const [l,setL]=useState<Profil[]>();useEffect(()=>{mesMatchs().then(setL)},[]);
 return <><h1 className="mb-5 text-3xl">Matchs</h1>{l?.length===0&&<p>Pas encore de match. Un match apparaît quand l’intérêt est réciproque.</p>}
 {l?.map(p=><Link key={p.id} href={`/messages/${p.id}`} className="block py-3 font-semibold">{p.prenom}, {p.ville}</Link>)}</>}
