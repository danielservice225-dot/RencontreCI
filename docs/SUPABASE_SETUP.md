# Configuration Supabase — Rencontre CI

Ce dépôt est prêt à se connecter à un projet Supabase appartenant au responsable de Rencontre CI. Aucun identifiant Supabase ni aucune migration de base de données ne sont inclus dans le dépôt.

## 1. Variables d'environnement

Dans Vercel → projet `rencontre-ci` → Settings → Environment Variables, configurer :

| Variable | Valeur |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clé Publishable du projet |

Activer au minimum les environnements Production, Preview et Development selon le besoin. Les mêmes variables peuvent être placées dans `.env.local` pour le développement local.

Ne jamais ajouter une clé `service_role` ou une clé `secret` à une variable `NEXT_PUBLIC_*`. Le code actuel n'a pas besoin de clé privilégiée.

## 2. URL d'authentification

Dans Supabase → Authentication → URL Configuration :

- Site URL : `https://rencontre-ci.vercel.app`
- Redirect URL : `https://rencontre-ci.vercel.app/auth/callback`
- Redirect URL locale : `http://localhost:3000/auth/callback`

Ajouter les URL des domaines Preview Vercel uniquement si les tests d'authentification doivent être effectués sur ces previews.

## 3. Méthodes de connexion

Dans Supabase → Authentication → Sign In / Providers :

- Activer Email.
- Configurer l'envoi d'emails et conserver la confirmation d'adresse email.
- Activer Phone/SMS seulement après avoir configuré un fournisseur SMS et ses identifiants.
- Définir les règles de mot de passe adaptées au produit.

Le parcours email gère l'inscription, la connexion, la confirmation par lien, la demande de réinitialisation et le changement de mot de passe. Le parcours téléphone utilise un code OTP SMS.

## 4. Données et sécurité à compléter par le responsable

Les données de base d'inscription (date de naissance, téléphone et acceptation des conditions) sont transmises aux métadonnées Auth de l'utilisateur. Le code ne crée pas automatiquement de table `profiles` et ne suppose pas de schéma métier particulier.

Avant d'activer les fonctionnalités de profil, de likes, de matchs, de messages, d'abonnement ou de paiement, le responsable doit créer et valider les tables et relations correspondantes, puis activer RLS sur chaque table exposée et écrire des politiques qui limitent chaque ligne à son propriétaire ou aux participants autorisés.

Ne jamais faire confiance à `user_metadata` pour accorder des rôles ou des privilèges : ces métadonnées peuvent être modifiées par l'utilisateur. Les rôles et permissions doivent être contrôlés côté serveur et stockés dans un emplacement protégé.

## 5. Vérification après configuration

1. Vérifier que les deux variables sont définies dans Vercel pour l'environnement testé.
2. Redéployer le projet après toute modification des variables.
3. Tester une inscription email et confirmer le lien reçu.
4. Tester la connexion, la déconnexion et la protection d'une page membre.
5. Tester le lien de réinitialisation et l'enregistrement d'un nouveau mot de passe.
6. Si le fournisseur SMS est activé, tester l'envoi et la validation d'un OTP.

Le dépôt ne peut pas valider une authentification réelle tant que les clés d'un projet Supabase valide et les réglages Auth du propriétaire ne sont pas disponibles.
