"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import { conversations,supprimerConversation,annulerMatch } from "@/lib/data";
export default function P(){const [l,setL]=useState<Awaited<ReturnType<typeof conversations>>>();const [msg,setMsg]=useState("");
 useEffect(()=>{conversations().then(setL)},[]);
 const retirer=async(id:string,f:(i:string)=>Promise<void>)=>{if(!msg.startsWith(id+f.name))return setMsg(id+f.name);try{await f(id);setL(x=>x?.filter(c=>c.id!==id));setMsg("")}catch(e){setMsg((e as Error).message)}};
 return <><h1 className="mb-5 text-3xl">Messages</h1>{l?.length===0&&<p>Aucune conversation.</p>}
 {l?.map(c=><div key={c.id} className="py-3"><Link href={"/messages/"+c.id} className="font-semibold">{c.prenom}</Link><p>{c.dernier}</p><div className="flex gap-4 text-sm underline">
  <button onClick={()=>retirer(c.id,supprimerConversation)}>{msg===c.id+supprimerConversation.name?"Confirmer":"Supprimer"}</button><button onClick={()=>retirer(c.id,annulerMatch)}>{msg===c.id+annulerMatch.name?"Confirmer":"Annuler le match"}</button></div></div>)}
 {msg.includes(" ")&&<p role="alert">{msg}</p>}</>}
