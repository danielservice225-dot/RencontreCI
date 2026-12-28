"use client";
import { useEffect,useState } from "react";
import { likesRecus } from "@/lib/data";
export default function P(){const [l,setL]=useState<Awaited<ReturnType<typeof likesRecus>>>();useEffect(()=>{likesRecus().then(setL)},[]);
 return <><h1 className="mb-5 text-3xl">Likes reçus</h1>{l?.length===0&&<p>Aucun like pour le moment.</p>}{l?.map(x=><p key={x.id} className="py-3">{x.prenom}</p>)}</>}
