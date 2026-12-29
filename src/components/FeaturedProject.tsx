import { caseStudyPath, type Project } from '#/data/projects';
import { DemoAccess } from './DemoAccess';
import { ProjectLinks } from './ProjectLinks';
import { ProjectScreenshot } from './ProjectScreenshot';
import { ProjectVideo } from './ProjectVideo';
import { TechList } from './TechList';

/** Le projet phare, en pleine largeur : sa vidéo ou sa capture principale, ses autres captures, ses points forts, ses liens. */
export function FeaturedProject({ project }: { project: Project }) {
  const [main, ...others] = project.screenshots;
  return (
    <article
      aria-labelledby={`${project.slug}-titre`}
      className="relative overflow-hidden rounded-2xl border border-accent/60 bg-card p-6 shadow-2xl shadow-black/20 sm:p-10"
    >
      {/* Lueur cuivrée dans l'angle : pur décor. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-accent/10 blur-3xl"
      />
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Projet phare</p>
      <h3 id={`${project.slug}-titre`} className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        {project.name}
      </h3>
      <p className="mt-3 text-lg font-medium">{project.tagline}</p>
      <p className="mt-4 max-w-3xl text-muted">{project.description}</p>
      {main && (
        <div className="mt-8 grid gap-4">
          {project.video ? (
            <ProjectVideo video={project.video} projectName={project.name} />
          ) : (
            <ProjectScreenshot screenshot={main} />
          )}
          {others.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {others.map((screenshot) => (
                <ProjectScreenshot key={screenshot.file} screenshot={screenshot} />
              ))}
            </div>
          )}
        </div>
      )}
      {project.highlights && (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="border-l-2 border-accent pl-4">
              {highlight}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-8 flex flex-col gap-5">
        <TechList stack={project.stack} label={`Technologies de ${project.name}`} />
        <DemoAccess project={project} />
        <ProjectLinks links={project.links} projectName={project.name} caseStudyHref={caseStudyPath(project)} />
      </div>
    </article>
  );
}
