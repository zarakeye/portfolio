import type { Project } from '#/data/projects';
import { DemoAccess } from './DemoAccess';
import { ProjectLinks } from './ProjectLinks';
import { TechList } from './TechList';

/** Le projet phare, en pleine largeur, avec ses points forts. */
export function FeaturedProject({ project }: { project: Project }) {
  return (
    <article aria-labelledby={`${project.slug}-titre`} className="rounded-2xl border-2 border-accent bg-card p-6 sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-wider text-accent">Projet phare</p>
      <h3 id={`${project.slug}-titre`} className="mt-2 text-3xl font-bold tracking-tight">
        {project.name}
      </h3>
      <p className="mt-2 text-lg font-medium">{project.tagline}</p>
      <p className="mt-4 max-w-3xl text-muted">{project.description}</p>
      {project.highlights && (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="border-l-2 border-accent pl-4">
              {highlight}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-6 flex flex-col gap-5">
        <TechList stack={project.stack} label={`Technologies de ${project.name}`} />
        <DemoAccess project={project} />
        <ProjectLinks links={project.links} projectName={project.name} />
      </div>
    </article>
  );
}
