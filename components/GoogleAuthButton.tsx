"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const PRODUCTION_URL = "https://rencontre-ci.vercel.app";

export function GoogleAuthButton({ label = "Continuer avec Google" }: { label?: string }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function signIn() {
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const params = new URLSearchParams(window.location.search);
      const requestedNext = params.get("next") || "/discover";
      const next = requestedNext.startsWith("/") && !requestedNext.startsWith("//")
        ? requestedNext
        : "/discover";

      // In production, never let a stale local Site URL redirect users to localhost.
      // Keep localhost only when deliberately testing the local development server.
      const isLocalhost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
      const appOrigin = isLocalhost ? window.location.origin : PRODUCTION_URL;
      const redirectTo = new URL("/auth/callback", appOrigin);
      redirectTo.searchParams.set("next", next);

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: redirectTo.toString() },
      });
      if (error) throw error;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Impossible de démarrer la connexion Google.");
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      <button type="button" onClick={signIn} disabled={busy}
        className="flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-prune/20 bg-white px-5 font-semibold text-prune shadow-sm transition hover:bg-rose/20 disabled:cursor-wait disabled:opacity-60">
        <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" transform="translate(0 4)"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.65 5.93c4.47-4.13 7.12-10.2 7.12-17.58Z"/>
          <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.2A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.87l-7.65-5.93c-2.12 1.42-4.84 2.27-8.25 2.27-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/>
        </svg>
        {busy ? "Redirection vers Google..." : label}
      </button>
      {message && <p role="alert" className="text-sm text-bordeaux">{message}</p>}
    </div>
  );
}
