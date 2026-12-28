// Points de branchement Supabase : remplacez le corps de chaque fonction.
export type Champs = Record<string,string>;
const absent=async(_:Champs):Promise<void>=>{throw new Error("Ce service n’est pas encore connecté. Aucune donnée n’a été envoyée.")};
export const inscrire=absent;       // supabase.auth.signUp
export const connecter=absent;      // supabase.auth.signInWithPassword
export const reinitialiser=absent;  // supabase.auth.resetPasswordForEmail
export const verifierOtp=absent;    // supabase.auth.verifyOtp
export const inscrireTelephone=absent; // supabase.auth.signInWithOtp({phone})
export const nouveauMotDePasse=absent; // supabase.auth.updateUser
