import type { MetadataRoute } from 'next';
import { PROFILE } from '#/data/profile';
import { ALL_PROJECTS, caseStudyPath } from '#/data/projects';

// Exigé par l'export statique : le fichier est écrit à la construction.
export const dynamic = 'force-static';

/** /sitemap.xml : l'accueil et les études de cas, pour les moteurs de recherche. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...ALL_PROJECTS.map(caseStudyPath).filter((path) => path !== undefined)];
  return paths.map((path) => ({ url: new URL(path, PROFILE.siteUrl).href }));
}
