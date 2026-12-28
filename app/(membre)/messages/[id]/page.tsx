"use client";
import { use,useEffect,useState } from "react";
import * as data from "@/lib/data";
export default function P({params}:{params:Promise<{id:string}>}){
 const {id}=use(params);const [l,setL]=useState<data.Message[]>([]);const [t,setT]=useState("");const [info,setInfo]=useState("");
 useEffect(()=>{data.messages(id).then(setL)},[id]); // ajouter ici l’abonnement Realtime
 const faire=async(f:()=>Promise<void>,ok:()=>void)=>{try{await f();ok()}catch(e){setInfo((e as Error).message)}};
 return <><h1 className="text-3xl">Conversation</h1>
 <div className="my-3 flex gap-5 underline"><button onClick={()=>faire(()=>data.signaler(id),()=>setInfo("Signalement envoyé."))}>Signaler</button><button onClick={()=>faire(()=>data.bloquer(id),()=>setInfo("Membre bloqué."))}>Bloquer</button></div>
 <p role="alert" className="text-bordeaux">{info}</p>
 {l.length===0&&<p>Aucun message.</p>}
 {l.map(m=><p key={m.id} className={`my-2 w-fit max-w-[80%] rounded-2xl px-4 py-2 ${m.moi?"ml-auto bg-bordeaux text-white":"bg-white"}`}>{m.texte}<small className="block opacity-70">{m.heure}{m.moi&&(m.lu?" · lu":" · envoyé")}</small></p>)}
 <form className="mt-5 flex gap-2" onSubmit={e=>{e.preventDefault();if(t.trim())faire(()=>data.envoyer(id,t.trim()),()=>setT(""))}}>
  <input aria-label="Message" value={t} maxLength={1000} onChange={e=>setT(e.target.value)} className="min-h-12 min-w-0 flex-1 rounded-full bg-white px-4 shadow-sm"/><button className="rounded-full bg-bordeaux px-5 text-white">Envoyer</button></form></>}
