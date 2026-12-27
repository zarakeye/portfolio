import Link from 'next/link';
import type { ProjectLink } from '#/data/projects';

const BUTTON = 'inline-block rounded-md px-4 py-2 text-sm font-medium';
const FILLED = `${BUTTON} bg-accent text-accent-fg hover:opacity-90`;
const OUTLINED = `${BUTTON} border border-border hover:border-accent`;

/** L'étude de cas s'il y en a une, la démo en bouton plein, puis les autres liens au contour. */
export function ProjectLinks({
  links,
  projectName,
  caseStudyHref,
}: {
  links: ProjectLink[];
  projectName: string;
  caseStudyHref?: string;
}) {
  return (
    <ul aria-label={`Liens de ${projectName}`} className="flex flex-wrap gap-3">
      {caseStudyHref && (
        <li>
          <Link href={caseStudyHref} className={OUTLINED}>
            Lire l&apos;étude de cas
            <span className="sr-only"> : {projectName}</span>
            <span aria-hidden="true"> →</span>
          </Link>
        </li>
      )}
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} className={link.kind === 'demo' ? FILLED : OUTLINED}>
            {link.label}
            <span className="sr-only"> : {projectName}</span>
            <span aria-hidden="true"> ↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
