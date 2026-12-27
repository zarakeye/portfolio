import { caseStudyPath, type Project } from '#/data/projects';
import { DemoAccess } from './DemoAccess';
import { ProjectLinks } from './ProjectLinks';
import { ProjectScreenshot } from './ProjectScreenshot';
import { TechList } from './TechList';

/** Un projet de formation : une carte, un titre de niveau 4 sous « Projets de formation ». */
export function ProjectCard({ project }: { project: Project }) {
  const [screenshot] = project.screenshots;
  return (
    <article
      aria-labelledby={`${project.slug}-titre`}
      className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 transition duration-300 hover:border-accent motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-xl motion-safe:hover:shadow-black/20"
    >
      {screenshot && <ProjectScreenshot screenshot={screenshot} />}
      <header>
        <h4 id={`${project.slug}-titre`} className="font-display text-2xl font-semibold">
          {project.name}
        </h4>
        <p className="mt-1 font-medium text-accent">{project.tagline}</p>
      </header>
      <p className="text-muted">{project.description}</p>
      <TechList stack={project.stack} label={`Technologies de ${project.name}`} />
      <DemoAccess project={project} />
      <div className="mt-auto pt-2">
        <ProjectLinks links={project.links} projectName={project.name} caseStudyHref={caseStudyPath(project)} />
      </div>
    </article>
  );
}
