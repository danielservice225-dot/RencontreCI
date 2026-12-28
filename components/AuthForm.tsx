"use client";
import { useState } from "react";
import * as auth from "@/lib/auth";
export type Champ={name:string;label:string;type:string;auto?:string;min?:number};
export function AuthForm({action,champs,bouton}:{action:keyof typeof auth;champs:Champ[];bouton:string}){
 const [msg,setMsg]=useState("");const [busy,setBusy]=useState(false);
 async function envoyer(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setMsg("");
  const d=Object.fromEntries(new FormData(e.currentTarget)) as auth.Champs;
  if(d.naissance){const l=new Date();l.setFullYear(l.getFullYear()-18);
   if(new Date(d.naissance)>l)return setMsg("Vous devez avoir au moins 18 ans.");}
  setBusy(true);
  try{await auth[action](d)}catch(x){setMsg((x as Error).message)}finally{setBusy(false)}
 }
 return <form onSubmit={envoyer} className="space-y-4">
  {champs.map(c=><label key={c.name} className="block font-semibold">{c.label}
   <input required name={c.name} type={c.type} autoComplete={c.auto} minLength={c.min} className={c.type==="checkbox"?"ml-3 size-5 align-middle":"mt-1 block min-h-12 w-full rounded-xl bg-white px-4 font-normal shadow-sm"}/></label>)}
  <p role="alert" className="text-bordeaux">{msg}</p>
  <button disabled={busy} className="min-h-12 w-full rounded-full bg-bordeaux font-semibold text-white disabled:opacity-50">{bouton}</button>
 </form>
}
