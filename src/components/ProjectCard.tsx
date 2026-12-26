import type { Project } from '#/data/projects';
import { DemoAccess } from './DemoAccess';
import { ProjectLinks } from './ProjectLinks';
import { TechList } from './TechList';

/** Un projet de formation : une carte, un titre de niveau 4 sous « Projets de formation ». */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article aria-labelledby={`${project.slug}-titre`} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
      <header>
        <h4 id={`${project.slug}-titre`} className="text-xl font-semibold">
          {project.name}
        </h4>
        <p className="mt-1 font-medium text-accent">{project.tagline}</p>
      </header>
      <p className="text-muted">{project.description}</p>
      <TechList stack={project.stack} label={`Technologies de ${project.name}`} />
      <DemoAccess project={project} />
      <div className="mt-auto pt-2">
        <ProjectLinks links={project.links} projectName={project.name} />
      </div>
    </article>
  );
}
