"use client";
import { useState } from "react";
import { enregistrerProfil } from "@/lib/data";
const champs=[["prenom","Prénom ou pseudonyme"],["ville","Ville"],["commune","Commune"],["bio","Présentation"],["interets","Centres d’intérêt"],["langues","Langues parlées"]];
const box="mt-1 block min-h-12 w-full rounded-xl bg-white px-4 font-normal shadow-sm";
export default function P(){
 const [v,setV]=useState<Record<string,string>>({});const [photo,setPhoto]=useState("");const [msg,setMsg]=useState("");
 const total=champs.length+5;const n=[...champs.map(c=>v[c[0]]),v.relation,v.naissance,v.genre,v.cherche,photo].filter(s=>s?.trim()).length;
 const set=(k:string,s:string)=>setV(o=>({...o,[k]:s}));
 return <><h1 className="text-3xl">Mon profil</h1><p className="my-3">Profil rempli à {Math.round(n/total*100)} %</p><progress value={n} max={total} className="w-full"/>
 <form className="mt-5 space-y-4" onSubmit={async e=>{e.preventDefault();try{await enregistrerProfil(new FormData(e.currentTarget));setMsg("Profil enregistré.")}catch(x){setMsg((x as Error).message)}}}>
  <label className="block font-semibold">Photo (JPEG, PNG ou WebP, 5 Mo maximum)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp" className="mt-1 block w-full" onChange={e=>{const f=e.target.files?.[0];if(!f)return;if(f.size>5e6){e.target.value="";setPhoto("");return setMsg("Photo trop lourde.")}setPhoto(URL.createObjectURL(f))}}/></label>
  {photo&&<img src={photo} alt="Aperçu" className="w-40 rounded-2xl"/>}
  {champs.map(([k,t])=><label key={k} className="block font-semibold">{t}<input name={k} onChange={e=>set(k,e.target.value)} className={box}/></label>)}
  <label className="block font-semibold">Date de naissance<input name="naissance" type="date" max={new Date(new Date().setFullYear(new Date().getFullYear()-18)).toISOString().slice(0,10)} onChange={e=>set("naissance",e.target.value)} className={box}/></label>
  {[["genre","Genre"],["cherche","Je souhaite rencontrer"]].map(([k,t])=><label key={k} className="block font-semibold">{t}<select name={k} onChange={e=>set(k,e.target.value)} className={box}><option value="">Choisir</option><option>Femme</option><option>Homme</option></select></label>)}
  <label className="block font-semibold">Relation recherchée<select name="relation" onChange={e=>set("relation",e.target.value)} className={box}><option value="">Choisir</option>{["Relation sérieuse","Relation durable","Faire connaissance","Amitié","Découverte"].map(o=><option key={o}>{o}</option>)}</select></label>
  <p role="alert" className="text-bordeaux">{msg}</p><button className="min-h-12 w-full rounded-full bg-bordeaux font-semibold text-white">Enregistrer</button></form></>}
