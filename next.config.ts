import type { NextConfig } from 'next';

/**
 * Export statique : `next build` écrit le site complet dans out/, servi tel quel par Caddy sur
 * https://stephanebazze.fr. Pas de serveur Node en production, donc pas d'optimisation d'images
 * à la volée ; trailingSlash produit /projets/hrnet/index.html, que Caddy sert sans réglage.
 */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
