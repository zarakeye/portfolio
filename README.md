# Portfolio — stephanebazze.fr

Mon portfolio de développeur full-stack JavaScript / TypeScript : ma présentation, AKFC (le projet
phare) et mes projets de formation, chacun avec sa démo en ligne et son code.

En ligne : **https://stephanebazze.fr**

## Technique

- **Next.js 16 en export statique** (`output: 'export'`) : `npm run build` écrit le site complet dans
  `out/`. Pas de serveur Node en production : Caddy sert les fichiers sur mon serveur.
- **TypeScript** strict, **Tailwind CSS 4**, code formaté par **Prettier** (`npm run format`).
- **Identité visuelle** : tabac, cuir et cuivre. Thème sombre par défaut, thème clair au choix
  (bouton de l'en-tête, choix retenu dans le navigateur, appliqué avant l'affichage). Titres en
  **Fraunces**, intégrée au site (`@fontsource-variable/fraunces`), sans appel à un service tiers.
- **Les contenus sont des données**, séparées de la mise en page, chacun écrit une seule fois :
  - `src/data/profile.ts` : ma présentation, mon parcours, mes contacts ;
  - `src/data/projects.ts` : les projets (texte, technologies, liens, identifiants de démo) ;
  - `src/data/technologies.ts` : chaque technologie et sa famille. La section « Compétences » se
    déduit des projets : chaque technologie y apparaît avec les projets qui l'emploient ;
  - `src/app/projets/<slug>/page.tsx` : l'étude de cas d'un projet, sur le gabarit
    commun `src/components/CaseStudy.tsx`. Le champ `hasCaseStudy` du projet affiche le lien sur sa carte ;
  - `src/data/sections.ts` : les sections de la page, qui donnent à la fois le menu et les titres.
- **Ma photo** : `public/photo.jpg`, déposée telle quelle. Sans elle, le site affiche mes initiales.
- **Les captures des projets** : `public/projets/<fichier>.jpg`, 1440 × 900, déclarées dans
  `projects.ts` avec leur texte alternatif. Une capture absente n'est simplement pas affichée.
  Un projet qui a deux thèmes peut donner aussi `lightFile` : le portfolio montre la capture opposée
  à son propre thème, pour qu'elle ressorte.
- **La vidéo d'AKFC** : `public/projets/akfc-demo.mp4` et son affiche `akfc-demo.jpg`, déclarées dans
  `projects.ts` (champ `video`) avec sa description écrite. Elle est muette, et ne se charge qu'au clic.

## Accessibilité

- Lien d'évitement « Aller au contenu », navigation complète au clavier, titres hiérarchisés,
  sections nommées, liens qui disent où ils mènent, même lus hors contexte.
- Couleurs par rôle (`globals.css`), en sombre et en clair, toutes au niveau AA de contraste
  (WCAG). Défilement doux, apparition des sections et cartes qui se soulèvent au survol
  seulement si l'utilisateur n'a pas demandé de réduire les animations ; l'apparition est en CSS
  seul (animation pilotée par le défilement) : sans elle, les sections s'affichent normalement.
- `npm test` passe la page au contrôle automatique **axe-core**, et vérifie la structure : un seul
  titre de niveau 1, une section par entrée du menu, une démo et un code pour chaque projet ;
  et le bouton de thème (bascule, choix retenu).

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
