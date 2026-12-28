# etal-site

Site de présentation d'ETAL (SANKORA HAUSS). Astro, pages fixes.

- Node 22 : `export PATH=~/.local/node-22/bin:$PATH` (Node 25 n'est pas accepté par Astro)
- `npm run dev`, `npm run build`, `npm run preview`
- Numéro, prix, domaine, vidéo, informations légales : `src/config.ts`, et rien d'autre
- `npm run ready` : échoue tant qu'une valeur reste à compléter. À lancer avant toute mise en ligne.
- Tant que le domaine manque, les pages demandent à Google de ne pas les garder (`noindex`)
