"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import * as auth from "@/lib/auth";

export type Champ = { name: string; label: string; type: string; auto?: string; min?: number };

export function AuthForm({ action, champs, bouton }: { action: keyof typeof auth; champs: Champ[]; bouton: string }) {
  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMsg("");
    setSuccess(false);
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as auth.Champs;
    if (d.naissance) {
      const limite = new Date();
      limite.setFullYear(limite.getFullYear() - 18);
      if (new Date(d.naissance) > limite) {
        setMsg("Vous devez avoir au moins 18 ans.");
        return;
      }
    }
    setBusy(true);
    try {
      await auth[action](d);
      if (action === "connecter") {
        router.replace("/discover");
        router.refresh();
        return;
      }
      if (action === "verifierOtp" || action === "verifierOtpEmail") {
        router.replace("/discover");
        router.refresh();
        return;
      }
      if (action === "nouveauMotDePasse") {
        router.replace("/login?password=updated");
        router.refresh();
        return;
      }
      if (action === "envoyerOtpEmail") {\n        const params = new URLSearchParams({ email: d.email });\n        router.push(`/login/email-otp/verify?${params.toString()}`);\n        return;\n      }\n      if (action === "inscrireTelephone") {
        const params = new URLSearchParams({ phone: d.telephone });
        router.push(`/register/phone/verify?${params.toString()}`);
        return;
      }
      setSuccess(true);
      form.reset();
    } catch (error) {
      setMsg((error as Error).message || "Une erreur est survenue.");
    } finally {
      setBusy(false);
    }
  }

  return <form onSubmit={envoyer} className="space-y-4">
    {champs.map((champ) => <label key={champ.name} className="block font-semibold">
      {champ.label}
      <input required name={champ.name} type={champ.type} autoComplete={champ.auto} minLength={champ.min}
        className={champ.type === "checkbox" ? "ml-3 size-5 align-middle" : "mt-1 block min-h-12 w-full rounded-xl bg-white px-4 font-normal shadow-sm"} />
    </label>)}
    {msg && <p role="alert" className="text-bordeaux">{msg}</p>}
    {success && <p role="status" className="text-green-700">{action === "reinitialiser" ? "Si cette adresse existe, un lien de réinitialisation vient d’être envoyé." : action === "inscrire" ? "Inscription enregistrée. Vérifie ta boîte mail et confirme ton adresse pour activer ton compte." : "Code vérifié avec succès."}</p> }
    <button disabled={busy} className="min-h-12 w-full rounded-full bg-bordeaux font-semibold text-white disabled:opacity-50">{busy ? "Patiente..." : bouton}</button>
  </form>;
}
