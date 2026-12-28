"use client";
import { useState } from "react";
import { Profil,rechercher } from "@/lib/data";
import { Champ,btn,genres,relations,villes } from "@/components/ui";
export default function P(){const [l,setL]=useState<Profil[]>();
 return <><h1 className="mb-5 text-3xl">Recherche</h1><form className="space-y-4" onSubmit={async e=>{e.preventDefault();setL(await rechercher(new FormData(e.currentTarget)))}}>
 <Champ n="ville" t="Ville" o={villes}/><Champ n="commune" t="Commune"/><Champ n="ageMin" t="Âge minimum" type="number"/><Champ n="ageMax" t="Âge maximum" type="number"/><Champ n="genre" t="Genre" o={genres}/><Champ n="relation" t="Relation" o={relations}/><Champ n="interet" t="Centre d’intérêt"/><Champ n="langue" t="Langue"/><Champ n="verifies" t="Profils vérifiés uniquement" type="checkbox"/><button className={btn}>Rechercher</button></form>
 {l&&(l.length?l.map(p=><p key={p.id} className="py-3">{p.prenom}, {p.age} ans, {p.ville}</p>):<p className="mt-4">Aucun résultat.</p>)}</>}
