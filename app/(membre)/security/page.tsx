"use client";
import Link from "next/link";
import { useState } from "react";
import { deconnecter } from "@/lib/data";
export default function P(){const [m,setM]=useState("");
 return <><h1 className="mb-5 text-3xl">Sécurité</h1><p><Link className="underline" href="/forgot-password">Changer mon mot de passe</Link></p><button className="my-4 underline" onClick={()=>deconnecter().then(()=>location.assign("/")).catch(e=>setM(e.message))}>Me déconnecter</button><p role="alert">{m}</p></>}
