"use client";
import { useEffect,useState } from "react";
import { notifications } from "@/lib/data";
export default function P(){const [l,setL]=useState<Awaited<ReturnType<typeof notifications>>>();useEffect(()=>{notifications().then(setL)},[]);
 return <><h1 className="mb-5 text-3xl">Notifications</h1>{l?.length===0&&<p>Aucune notification.</p>}{l?.map(x=><p key={x.id} className="py-3">{x.texte}</p>)}</>}
