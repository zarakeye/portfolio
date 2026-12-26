import { PROFILE } from '#/data/profile';
import { SECTIONS } from '#/data/sections';
import { ThemeToggle } from './ThemeToggle';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3">
        <a href="#" className="font-display text-lg font-semibold">
          {PROFILE.name}
        </a>
        <div className="flex items-center gap-5">
          <nav aria-label="Sections de la page">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-muted underline-offset-4 hover:text-fg hover:underline">
                    {section.title}
                  </a>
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
