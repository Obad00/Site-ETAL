# etal-site

Site de présentation d'ETAL (SANKORA HAUSS). Astro, pages fixes.

- Node 22 : `export PATH=~/.local/node-22/bin:$PATH` (fixé dans `package.json`)
- `npm run dev`, `npm run build`, `npm run preview`
- Numéro, prix, domaine, vidéo, informations légales : `src/config.ts`, et rien d'autre
- `npm run ready` : rappelle ce qui manque encore (domaine, vrai prix), sans rien bloquer
- Vercel : projet séparé de l'app, commande `npm run build`, dossier `dist`, aucune variable. Ne pas activer « Web Analytics » ni « Speed Insights » : la page Confidentialité dit que le site ne mesure pas les visites.
- Tant que `indexed` vaut `false`, les pages demandent à Google de ne pas les garder (`noindex`)
