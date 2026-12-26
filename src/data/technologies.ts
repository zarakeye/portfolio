/**
 * Chaque technologie citée sur le site, et la famille sous laquelle la section « Compétences »
 * la range. Les projets ne citent que des noms de cette liste (le type `Technology` l'impose) :
 * la section « Compétences » se déduit ainsi des projets, sans liste à tenir à jour à part.
 */
export const TECHNOLOGY_FAMILIES = {
  React: 'Interface',
  'Next.js': 'Interface',
  TypeScript: 'Interface',
  'React Router': 'Interface',
  'Tailwind CSS': 'Interface',
  Sass: 'Interface',
  Recharts: 'Interface',
  Zustand: "État de l'application",
  'Redux Toolkit': "État de l'application",
  'React Hook Form': "État de l'application",
  'Node.js / Express': 'Serveur et données',
  tRPC: 'Serveur et données',
  Prisma: 'Serveur et données',
  PostgreSQL: 'Serveur et données',
  MongoDB: 'Serveur et données',
  Vite: 'Outils et qualité',
  Vitest: 'Outils et qualité',
  Playwright: 'Outils et qualité',
  Docker: 'Outils et qualité',
} as const;

export type Technology = keyof typeof TECHNOLOGY_FAMILIES;
export type TechnologyFamily = (typeof TECHNOLOGY_FAMILIES)[Technology];
