# Déploiement Vercel
1. Poussez le code sur un dépôt GitHub privé, puis importez-le dans Vercel.
2. Ajoutez les variables de `.env.example`. APP_URL = adresse publique du site.
3. SasPay : créez un webhook vers APP_URL/api/paiement/webhook et copiez le secret. Commencez en mode test.
4. SASPAY_BASE_URL : adresse de l'API indiquée par docs.saspay.me (test ou production).
5. Tests : `npm test`.
