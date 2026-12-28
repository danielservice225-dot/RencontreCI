"use client";
import { useEffect,useRef,useState } from "react";
import { Profil,profilsADecouvrir,reagir } from "@/lib/data";
export default function P(){
 const [liste,setListe]=useState<Profil[]>();const [msg,setMsg]=useState("");const x=useRef(0);const busy=useRef(false);
 useEffect(()=>{profilsADecouvrir().then(setListe).catch(e=>setMsg(e.message))},[]);
 const p=liste?.[0];
 async function choisir(like:boolean){if(!p||busy.current)return;busy.current=true;
  try{await reagir(p.id,like);setListe(l=>l?.slice(1))}catch(e){setMsg((e as Error).message)}finally{busy.current=false}}
 return <><h1 className="mb-5 text-3xl">Découvrir</h1><p role="alert" className="text-bordeaux">{msg}</p>
 {!p?<p>{liste?"Aucun profil à découvrir pour le moment.":"Chargement"}</p>:<>
  <article onPointerDown={e=>x.current=e.clientX} onPointerUp={e=>{const d=e.clientX-x.current;if(Math.abs(d)>90)choisir(d>0)}} className="touch-pan-y select-none overflow-hidden rounded-3xl bg-white shadow-lg">
   {p.photo&&<img src={p.photo} alt={p.prenom} draggable={false} className="aspect-[4/5] w-full object-cover"/>}
   <div className="p-5"><h2 className="text-2xl">{p.prenom}, {p.age} ans</h2><p>{p.ville}</p>
    {p.verification&&<p className="text-bordeaux">{p.verification==="profil"?"Profil vérifié":"Téléphone vérifié"}</p>}
    <p className="mt-3">{p.bio}</p><p className="mt-2 text-bordeaux">{p.interets.join(", ")}</p></div></article>
  <div className="mt-5 grid grid-cols-2 gap-4"><button onClick={()=>choisir(false)} className="min-h-12 rounded-full bg-rose/30 font-semibold">Passer</button><button onClick={()=>choisir(true)} className="min-h-12 rounded-full bg-bordeaux font-semibold text-white">J’aime</button></div></>}</>}
