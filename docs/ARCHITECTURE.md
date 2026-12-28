# Architecture
Navigateur -> Next.js (Vercel) -> Supabase (Auth, PostgreSQL avec RLS, Storage, Realtime).
SasPay : transaction créée par le serveur ; activation seulement après webhook signé ET vérification du statut chez le prestataire.
Clés secrètes côté serveur uniquement. Messages illisibles par les administrateurs ordinaires.

## Design system
Prune #171426, bordeaux #8C315C, rose #D7A5B9, or #D6B779, ivoire #FAF8FA.
Titres Fraunces, texte Figtree. Boutons de 48 px, focus visible, mouvements réduits respectés.

## Suivi (à faire sauf mention)
1. Architecture et design system : fait
2. Interface publique (accueil fait ; pages publiques et formulaires faits ; textes juridiques à valider) ; authentification Supabase à brancher par vous dans lib/auth.ts
3. Schéma SQL (22 tables), RLS, profils, photos
4. Découverte, recherche, filtres, likes, matchs
5. Messagerie temps réel, blocage, signalement
6. Vérification, confidentialité, notifications
7. Abonnements, SasPay, webhooks
8. Administration, rôles, journaux, anti-fraude
9. PWA Android
10. Tests, sécurité, formalités ARTCI, guides
