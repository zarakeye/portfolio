import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Project } from '#/data/projects';
import { DemoAccess } from './DemoAccess';
import { ProjectLinks } from './ProjectLinks';
import { TechList } from './TechList';

export type CaseStudySection = { id: string; title: string; content: ReactNode };

/**
 * L'étude de cas d'un projet : le gabarit commun à toutes. Nom, accroche, technologies et liens
 * viennent des données du projet ; la page n'apporte que son texte. Le sommaire et les titres
 * viennent de la même liste de sections.
 */
export function CaseStudy({
  project,
  introduction,
  sections,
}: {
  project: Project;
  introduction: string;
  sections: CaseStudySection[];
}) {
  return (
    <article aria-labelledby="etude-titre" className="mx-auto max-w-5xl px-6 pb-20 pt-10">
      <Link href="/#projets" className="text-sm text-muted underline-offset-4 hover:text-fg hover:underline">
        <span aria-hidden="true">← </span>Tous les projets
      </Link>
      <header className="mt-8 border-b border-border pb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Étude de cas</p>
        <h1 id="etude-titre" className="mt-2 font-display text-4xl font-semibold tracking-tight wrap-break-word sm:text-6xl">
          {project.name}
        </h1>
        <p className="mt-4 text-xl font-medium">{project.tagline}</p>
        <p className="mt-4 max-w-3xl text-lg text-muted">{introduction}</p>
        <div className="mt-8 flex flex-col gap-5">
          <TechList stack={project.stack} label={`Technologies de ${project.name}`} />
          <ProjectLinks links={project.links} projectName={project.name} />
        </div>
      </header>

      <div className="mt-10 gap-14 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-labelledby="sommaire-titre" className="mb-12 lg:sticky lg:top-24 lg:mb-0 lg:self-start">
          <p id="sommaire-titre" className="text-sm font-semibold uppercase tracking-wider text-muted">
            Sommaire
          </p>
          <ol className="mt-3 space-y-2 border-l border-border pl-4 text-sm">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-muted underline-offset-4 hover:text-accent hover:underline">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl space-y-16">
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-titre`}>
              <h2 id={`${section.id}-titre`} className="mb-5 font-display text-3xl font-semibold tracking-tight">
                {section.title}
              </h2>
              <div className="space-y-5 leading-relaxed">{section.content}</div>
            </section>
          ))}
          <aside aria-label="Voir le projet" className="space-y-5 rounded-xl border border-border bg-card p-6">
            <p className="font-display text-xl font-semibold">Le voir tourner</p>
            <DemoAccess project={project} />
            <ProjectLinks links={project.links} projectName={project.name} />
          </aside>
        </div>
      </div>
    </article>
  );
}

/** Une décision technique : le problème, ce que j'ai choisi, ce que ça coûte. */
export function Decision({
  title,
  problem,
  choice,
  price,
}: {
  title: string;
  problem: ReactNode;
  choice: ReactNode;
  price: ReactNode;
}) {
  const steps = [
    { label: 'Le problème', text: problem },
    { label: "Ce que j'ai choisi", text: choice },
    { label: 'Le prix', text: price },
  ];
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <dl className="mt-4 space-y-4">
        {steps.map((step) => (
          <div key={step.label}>
            <dt className="text-sm font-semibold text-accent">{step.label}</dt>
            <dd className="mt-1">{step.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Une liste à puces dans le texte d'une étude de cas. */
export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
