import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteHeader } from '#/components/SiteHeader';
import { SkipLink } from '#/components/SkipLink';
import { THEME_SCRIPT } from '#/components/theme';
import { PROFILE } from '#/data/profile';
import './globals.css';

const title = `${PROFILE.name} — ${PROFILE.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title,
  description: PROFILE.summary,
  openGraph: { title, description: PROFILE.summary, url: PROFILE.siteUrl, locale: 'fr_FR', type: 'website' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning : THEME_SCRIPT peut poser data-theme sur <html> avant React.
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="bg-surface font-sans text-fg antialiased">
        <SkipLink />
        <SiteHeader />
        <main id="contenu" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <footer className="border-t border-border">
          <p className="mx-auto max-w-5xl px-6 py-8 text-sm text-muted">
            Site statique construit avec Next.js et Tailwind CSS, hébergé sur mon serveur.{' '}
            <a href={PROFILE.siteRepository} className="underline underline-offset-4 hover:text-fg">
              Voir son code
            </a>
            .
          </p>
        </footer>
      </body>
    </html>
  );
}
