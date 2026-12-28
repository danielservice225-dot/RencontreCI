"use client";

import { createClient } from "@/lib/supabase/client";

export type Champs = Record<string, string>;

function required(value: string | undefined, label: string) {
  if (!value?.trim()) throw new Error(`Le champ ${label} est obligatoire.`);
  return value.trim();
}

function authError(error: { message: string }) {
  const message = error.message;
  if (/invalid login credentials/i.test(message)) return "Adresse email ou mot de passe incorrect.";
  if (/user already registered/i.test(message)) return "Cette adresse email possède déjà un compte.";
  if (/email not confirmed/i.test(message)) return "Confirme ton adresse email avant de te connecter.";
  if (/password should be at least/i.test(message)) return "Le mot de passe doit contenir au moins 8 caractères.";
  if (/token has expired or is invalid|otp_expired/i.test(message)) return "Ce code est expiré ou incorrect. Demande un nouveau code.";
  return message;
}

export async function inscrire(fields: Champs): Promise<void> {
  if (fields.conditions !== "on") throw new Error("Tu dois accepter les conditions générales.");
  const email = required(fields.email, "email").toLowerCase();
  const password = required(fields.motdepasse, "mot de passe");
  if (password.length < 8) throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
  const phone = fields.telephone?.trim() || null;
  const birthDate = required(fields.naissance, "date de naissance");
  const supabase = createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${window.location.origin}/auth/callback?next=/discover`,
      data: { phone, birth_date: birthDate, terms_accepted: true },
    },
  });
  if (error) throw new Error(authError(error));
}

export async function connecter(fields: Champs): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: required(fields.email, "email").toLowerCase(),
    password: required(fields.motdepasse, "mot de passe"),
  });
  if (error) throw new Error(authError(error));
}

export async function envoyerOtpEmail(fields: Champs): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email: required(fields.email, "email").toLowerCase(),
    options: { shouldCreateUser: false },
  });
  if (error) throw new Error(authError(error));
}

export async function verifierOtpEmail(fields: Champs): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.auth.verifyOtp({
    email: required(fields.email, "email").toLowerCase(),
    token: required(fields.code, "code de vérification"),
    type: "email",
  });
  if (error) throw new Error(authError(error));
}

export async function reinitialiser(fields: Champs): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(
    required(fields.email, "email").toLowerCase(),
    { redirectTo: `${window.location.origin}/auth/callback?next=/reset-password` },
  );
  if (error) throw new Error(authError(error));
}

export async function verifierOtp(fields: Champs): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.auth.verifyOtp({
    phone: required(fields.telephone, "téléphone"),
    token: required(fields.code, "code de vérification"),
    type: "sms",
  });
  if (error) throw new Error(authError(error));
}

export async function inscrireTelephone(fields: Champs): Promise<void> {
  if (fields.conditions !== "on") throw new Error("Tu dois accepter les conditions générales.");
  const phone = required(fields.telephone, "téléphone");
  const birthDate = required(fields.naissance, "date de naissance");
  const supabase = createClient();
  const { error } = await supabase.auth.signInWithOtp({
    phone,
    options: { shouldCreateUser: true, data: { birth_date: birthDate, terms_accepted: true } },
  });
  if (error) throw new Error(authError(error));
}

export async function nouveauMotDePasse(fields: Champs): Promise<void> {
  const password = required(fields.motdepasse, "mot de passe");
  if (password.length < 8) throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
  const supabase = createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw new Error(authError(error));
}
