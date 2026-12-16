# E-CONNEX

Site d'E-CONNEX, électricien à Toulouse et en Occitanie. Next.js 16 (App Router) + Tailwind CSS v4.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Contenu

Tous les textes sont dans `src/content/` :

- `services.ts` : pages services (URLs historiques `/…-toulouse/` conservées)
- `cities.ts` : pages villes `/electricien-<ville>/`
- `faq.ts`, `guides.ts`, `realisations.ts`

Ajouter une ville dans `cities.ts` crée sa page, ses liens et son entrée dans le sitemap.

## Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL canonique (défaut : `https://e-connex.fr`) |
| `RESEND_API_KEY` | Envoi des demandes de devis par e-mail (Resend) |
| `QUOTE_TO_EMAIL` | Destinataire des demandes (défaut : `contact@e-connex.fr`) |
| `QUOTE_FROM_EMAIL` | Expéditeur (domaine vérifié chez Resend) |
