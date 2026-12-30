import type { Technology } from './technologies';

export type ProjectLink = {
  /** Ce que le lien ouvre, dit pour lui-même (« Code de l'API »), lisible hors contexte. */
  label: string;
  href: string;
  kind: 'demo' | 'code' | 'package' | 'site';
};

/**
 * Une capture d'écran du projet, dans public/projets/. Tant que le fichier n'y est pas, la carte
 * s'affiche sans elle : on peut ajouter les captures une à une, sans toucher au code.
 */
export type Screenshot = {
  file: string;
  /**
   * La même vue, application en thème clair, si elle a les deux thèmes. Le portfolio montre alors la
   * capture opposée à son propre thème, pour qu'elle ressorte sur le fond ; `file` est la sombre.
   */
  lightFile?: string;
  /** Ce que montre la capture, pour qui ne la voit pas. */
  alt: string;
};

/** Une vidéo de démonstration, muette, dans public/projets/. */
export type ProjectVideo = {
  file: string;
  /** L'image montrée avant la lecture. */
  poster: string;
  duration: string;
  /** Ce que la vidéo montre, scène par scène, pour qui ne la voit pas. */
  transcript: string[];
};

/** Un identifiant de démonstration affiché sur la carte, pour essayer le projet sans demander. */
export type DemoCredential = { label: string; value: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** Points forts, montrés seulement pour le projet mis en avant. */
  highlights?: string[];
  stack: Technology[];
  /** La première est l'image principale de la carte et celle des aperçus de lien ; les suivantes, pour le projet phare. */
  screenshots: Screenshot[];
  /** Sur la carte du projet phare, elle prend la place de la première capture. */
  video?: ProjectVideo;
  links: ProjectLink[];
  /** Le projet a son étude de cas, à l'adresse /projets/<slug>/ (voir caseStudyPath). */
  hasCaseStudy?: boolean;
  demoCredentials?: DemoCredential[];
  /** Précision sur la démo (données fictives, réinitialisation…). */
  demoNote?: string;
};

/** Adresse, dans le site, d'un fichier de public/projets/ (capture, vidéo). */
export const projectFilePath = (file: string) => `/projets/${file}`;

/** L'adresse de l'étude de cas d'un projet, s'il en a une. */
export const caseStudyPath = (project: Project) => (project.hasCaseStudy ? `/projets/${project.slug}/` : undefined);

const GITHUB = 'https://github.com/zarakeye';
const DOMAIN = 'stephanebazze.fr';

/** Le projet phare, présenté en grand en tête de la section « Projets ». */
export const FEATURED_PROJECT: Project = {
  slug: 'akfc',
  name: 'AKFC',
  tagline: "L'application de mon club de kung-fu, en production",
  description:
    "Une vitrine que les administrateurs du club mettent à jour eux-mêmes, et une plateforme de gestion de l'association : espace membre, droits par groupes, médiathèque, droit à l'image des mineurs. Conçue et construite seul, bénévolement, de la base de données au déploiement.",
  highlights: [
    "Full-stack TypeScript : Next.js et React, tRPC, Prisma sur PostgreSQL, déployé avec Docker sur un serveur que j'administre.",
    "Des droits d'accès hérités d'un arbre de groupes, protégés par des tests d'intégration sur une vraie base.",
    "Le droit à l'image vérifié par l'application : les personnes taguées sur une photo sont comparées à leurs autorisations, et une galerie publique est bloquée si l'une d'elles a refusé.",
    "L'accessibilité au quotidien : lien d'évitement, noms accessibles, erreurs annoncées aux lecteurs d'écran, tests qui trouvent les éléments par leur rôle.",
    'Documenté chapitre par chapitre. Construit avec un agent IA comme partenaire de réflexion et de code : chaque décision reste la mienne, chaque changement passe la vérification des types et les tests.',
  ],
  stack: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'React Hook Form',
    'tRPC',
    'Prisma',
    'PostgreSQL',
    'Docker',
    'Vitest',
    'Playwright',
  ],
  screenshots: [
    {
      file: 'akfc-accueil.jpg',
      lightFile: 'akfc-accueil-clair.jpg',
      alt: "Page d'accueil du site du club : le carrousel de photos des entraînements, puis le logo.",
    },
    {
      file: 'akfc-mediatheque.jpg',
      lightFile: 'akfc-mediatheque-clair.jpg',
      alt: "La médiathèque en administration : l'arborescence des dossiers, trois photos, et l'aperçu de celle qui est sélectionnée.",
    },
    {
      file: 'akfc-galerie.jpg',
      lightFile: 'akfc-galerie-clair.jpg',
      alt: "Une galerie publique bloquée : pour chaque photo et chaque usage, un verdict vert, orange ou rouge selon l'accord des personnes taguées.",
    },
  ],
  video: {
    file: 'akfc-demo.mp4',
    poster: 'akfc-demo.jpg',
    duration: '1 min 37',
    transcript: [
      "L'accueil du site, avec son carrousel de photos, puis la page d'une discipline ouverte depuis le menu. Le club présente ses cours, et met son site à jour sans développeur.",
      "En administration, la page « L'association » : on ajoute un bloc de texte sous les photos, on écrit une phrase, puis on publie la page en un clic.",
      "La médiathèque : on ouvre un dossier de photos, puis l'aperçu de l'une d'elles.",
      "Un responsable prépare une galerie publique avec trois photos. La troisième passe au rouge : une personne a refusé d'apparaître sur le site public, et l'application bloque la photo.",
      "Côté membre, « Où j'apparais » montre les photos où l'on a été identifié. Le membre en refuse une : elle n'est plus diffusée hors du club, et ce refus peut s'annuler.",
      'Un tableau trié au clavier : Tab pour atteindre une colonne, Entrée pour trier, Entrée encore pour inverser.',
    ],
  },
  links: [
    {
      label: 'Essayer la démo',
      href: 'https://codespaces.new/zarakeye/akfc?devcontainer_path=.devcontainer%2Fdemo%2Fdevcontainer.json',
      kind: 'demo',
    },
    { label: 'Site du club', href: 'https://akfc.fr', kind: 'site' },
    { label: 'Code', href: `${GITHUB}/akfc`, kind: 'code' },
  ],
  hasCaseStudy: true,
  demoNote:
    "La démo ouvre une copie de l'application rien que pour vous, avec des données fictives et des parcours guidés. Il faut un compte GitHub (gratuit, sans carte bancaire) et compter quelques minutes de préparation.",
};

/** Les projets de la formation, dans l'ordre où ils sont présentés. */
export const TRAINING_PROJECTS: Project[] = [
  {
    slug: 'hrnet',
    name: 'HRnet',
    tagline: "Application RH : d'une application jQuery à React",
    description:
      "Migration vers React d'une application interne de gestion des employés, avec une bibliothèque de composant créée pour remplacer un plugin jQuery. Après la formation, je lui ai ajouté une API Express avec Prisma et PostgreSQL, sécurisée et documentée.",
    stack: ['React', 'TypeScript', 'Zustand', 'Vite', 'Tailwind CSS', 'Node.js / Express', 'Prisma', 'PostgreSQL'],
    screenshots: [
      { file: 'hrnet.jpg', alt: 'La liste des employés de HRnet, dans le tableau de @zarakeye/react-table.' },
    ],
    links: [
      { label: 'Démo', href: `https://hrnet.${DOMAIN}`, kind: 'demo' },
      { label: "Code de l'interface", href: `${GITHUB}/HRnet`, kind: 'code' },
      { label: "Code de l'API", href: `${GITHUB}/hrnet-backend`, kind: 'code' },
    ],
    hasCaseStudy: true,
    demoCredentials: [{ label: 'Mot de passe', value: 'hrnet-demo-pass' }],
    demoNote: 'Données fictives, réinitialisées chaque nuit.',
  },
  {
    slug: 'react-table',
    name: '@zarakeye/react-table',
    tagline: 'Un composant Table React publié sur npm',
    description:
      "Un tableau générique et typé : tri, recherche, pagination, et des styles personnalisables avec Tailwind. Il s'utilise au clavier comme à la souris. Né pour HRnet, il sert aussi dans AKFC.",
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vitest'],
    screenshots: [
      {
        file: 'react-table.jpg',
        alt: 'La page de démonstration de @zarakeye/react-table : un tableau trié, avec recherche et pagination.',
      },
    ],
    hasCaseStudy: true,
    links: [
      { label: 'Démo', href: `https://tablelib.${DOMAIN}`, kind: 'demo' },
      { label: 'Code', href: `${GITHUB}/react-table`, kind: 'code' },
      { label: 'Paquet npm', href: 'https://www.npmjs.com/package/@zarakeye/react-table', kind: 'package' },
    ],
  },
  {
    slug: 'argentbank',
    name: 'ArgentBank',
    tagline: "L'espace client d'une banque en ligne",
    description:
      "Connexion, profil modifiable et état global avec Redux Toolkit, puis la spécification en Swagger des routes de transactions à venir. Après la formation, j'ai repris et sécurisé son API Express et MongoDB.",
    stack: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'React Router',
      'Vite',
      'Tailwind CSS',
      'Node.js / Express',
      'MongoDB',
    ],
    screenshots: [
      { file: 'argentbank.jpg', alt: "L'espace client d'ArgentBank : le profil de l'utilisateur et ses comptes." },
    ],
    hasCaseStudy: true,
    links: [
      { label: 'Démo', href: `https://argentbank.${DOMAIN}`, kind: 'demo' },
      { label: "Code de l'interface", href: `${GITHUB}/argentbank`, kind: 'code' },
      { label: "Code de l'API", href: `${GITHUB}/argentBank_backend`, kind: 'code' },
    ],
    demoCredentials: [
      { label: 'Identifiant', value: 'tony@stark.com' },
      { label: 'Mot de passe', value: 'password123' },
    ],
    demoNote: 'Comptes de démonstration réinitialisés chaque nuit.',
  },
  {
    slug: 'sportsee',
    name: 'SportSee',
    tagline: "Un tableau de bord d'analytics sportives",
    description:
      "Graphiques d'activité, de sessions et de performance avec Recharts, alimentés par une API, et une couche de données qui met ses réponses en forme. Après la formation, l'API est passée de données écrites en dur à MongoDB.",
    stack: ['React', 'TypeScript', 'Recharts', 'React Router', 'Vite', 'Tailwind CSS', 'Node.js / Express', 'MongoDB'],
    screenshots: [
      {
        file: 'sportsee.jpg',
        alt: "Le tableau de bord de SportSee : activité quotidienne, sessions, performance et score d'un utilisateur.",
      },
    ],
    hasCaseStudy: true,
    links: [
      { label: 'Démo', href: `https://sportsee.${DOMAIN}`, kind: 'demo' },
      { label: "Code de l'interface", href: `${GITHUB}/SportSee_frontend`, kind: 'code' },
      { label: "Code de l'API", href: `${GITHUB}/sportsee-backend`, kind: 'code' },
    ],
  },
  {
    slug: 'kasa',
    name: 'Kasa',
    tagline: 'Un site de location entre particuliers',
    description:
      "Les pages d'accueil, de logement et d'erreur avec React Router ; des composants réutilisables (carrousel, menus dépliants) et des animations en Sass.",
    stack: ['React', 'TypeScript', 'React Router', 'Vite', 'Sass'],
    screenshots: [
      { file: 'kasa.jpg', alt: "La page d'un logement sur Kasa : carrousel de photos, hôte, équipements." },
    ],
    hasCaseStudy: true,
    links: [
      { label: 'Démo', href: `https://kasa.${DOMAIN}`, kind: 'demo' },
      { label: 'Code', href: `${GITHUB}/kasa-app`, kind: 'code' },
    ],
  },
];

export const ALL_PROJECTS: Project[] = [FEATURED_PROJECT, ...TRAINING_PROJECTS];

/** Un projet par son slug ; une faute de frappe arrête la construction du site. */
export function projectBySlug(slug: string): Project {
  const project = ALL_PROJECTS.find((candidate) => candidate.slug === slug);
  if (!project) throw new Error(`Projet inconnu : ${slug}`);
  return project;
}
