import type { ProjectLink } from '#/data/projects';

/** La démo (ou le site) en bouton plein ; le code et le paquet en boutons au contour. */
export function ProjectLinks({ links, projectName }: { links: ProjectLink[]; projectName: string }) {
  return (
    <ul aria-label={`Liens de ${projectName}`} className="flex flex-wrap gap-3">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className={
              link.kind === 'demo'
                ? 'inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg hover:opacity-90'
                : 'inline-block rounded-md border border-border px-4 py-2 text-sm font-medium hover:border-accent'
            }
          >
            {link.label}
            <span className="sr-only"> de {projectName}</span>
            <span aria-hidden="true"> ↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
