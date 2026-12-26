# Portfolio — stephanebazze.fr

Mon portfolio de développeur full-stack JavaScript / TypeScript : ma présentation, AKFC (le projet
phare) et mes projets de formation, chacun avec sa démo en ligne et son code.

En ligne : **https://stephanebazze.fr**

## Technique

- **Next.js 16 en export statique** (`output: 'export'`) : `npm run build` écrit le site complet dans
  `out/`. Pas de serveur Node en production : Caddy sert les fichiers sur mon serveur.
- **TypeScript** strict, **Tailwind CSS 4**.
- **Les contenus sont des données**, séparées de la mise en page, chacun écrit une seule fois :
  - `src/data/profile.ts` : ma présentation, mon parcours, mes contacts ;
  - `src/data/projects.ts` : les projets (texte, technologies, liens, identifiants de démo) ;
  - `src/data/technologies.ts` : chaque technologie et sa famille. La section « Compétences » se
    déduit des projets : chaque technologie y apparaît avec les projets qui l'emploient ;
  - `src/data/sections.ts` : les sections de la page, qui donnent à la fois le menu et les titres.
- **Ma photo** : `public/photo.jpg`, déposée telle quelle. Sans elle, le site affiche mes initiales.

## Accessibilité

- Lien d'évitement « Aller au contenu », navigation complète au clavier, titres hiérarchisés,
  sections nommées, liens qui disent où ils mènent, même lus hors contexte.
- Couleurs par rôle (`globals.css`), en clair et en sombre selon le réglage du système, toutes au
  niveau AA de contraste (WCAG) ; défilement doux seulement si l'utilisateur n'a pas demandé de
  réduire les animations.
- `npm test` passe la page au contrôle automatique **axe-core**, et vérifie la structure : un seul
  titre de niveau 1, une section par entrée du menu, une démo et un code pour chaque projet.

## Commandes

```bash
npm ci
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm test
npm run build      # site statique dans out/
```

## Mise en ligne

Sur le serveur, `bash deploy-front.sh portfolio` récupère la branche `main`, construit le site dans un
conteneur Node jetable et remplace d'un coup le dossier servi par Caddy.
