import Link from 'next/link';
import { PROFILE } from '#/data/profile';
import { SECTIONS } from '#/data/sections';
import { ThemeToggle } from './ThemeToggle';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3">
        <Link href="/" className="font-display text-lg font-semibold">
          {PROFILE.name}
        </Link>
        <div className="flex items-center gap-5">
          <nav aria-label="Sections de l'accueil">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <Link
                    href={`/#${section.id}`}
                    className="text-muted underline-offset-4 hover:text-fg hover:underline"
                  >
                    {section.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
