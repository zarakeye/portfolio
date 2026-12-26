import { ALL_PROJECTS } from '#/data/projects';
import { TECHNOLOGY_FAMILIES, type Technology, type TechnologyFamily } from '#/data/technologies';

/**
 * Les compétences se lisent dans les projets : pour chaque technologie, les projets qui
 * l'emploient. Rien n'est écrit ici à la main, tout vient des données des projets.
 */
function projectsByTechnology() {
  const byFamily = new Map<TechnologyFamily, Map<Technology, string[]>>();
  for (const technology of Object.keys(TECHNOLOGY_FAMILIES) as Technology[]) {
    const projects = ALL_PROJECTS.filter((project) => project.stack.includes(technology)).map(
      (project) => project.name,
    );
    if (projects.length === 0) continue;
    const family = TECHNOLOGY_FAMILIES[technology];
    if (!byFamily.has(family)) byFamily.set(family, new Map());
    byFamily.get(family)!.set(technology, projects);
  }
  return byFamily;
}

export function Skills() {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {[...projectsByTechnology()].map(([family, technologies]) => (
        <div key={family}>
          <h3 className="mb-3 font-display text-xl font-semibold text-accent">{family}</h3>
          <dl className="space-y-2">
            {[...technologies].map(([technology, projects]) => (
              <div key={technology} className="flex flex-wrap gap-x-2">
                <dt className="font-medium">{technology}</dt>
                <dd className="text-muted">{projects.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
