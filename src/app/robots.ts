import type { MetadataRoute } from 'next';
import { PROFILE } from '#/data/profile';

// Exigé par l'export statique : le fichier est écrit à la construction.
export const dynamic = 'force-static';

/** /robots.txt : tout le site peut être indexé. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${PROFILE.siteUrl}/sitemap.xml` };
}
