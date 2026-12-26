import type { Project } from '#/data/projects';

/** Ce qu'il faut savoir pour essayer la démo : identifiants éventuels et précision. */
export function DemoAccess({ project }: { project: Project }) {
  if (!project.demoCredentials && !project.demoNote) return null;
  return (
    <div className="rounded-md bg-surface px-4 py-3 text-sm">
      {project.demoCredentials && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
          {project.demoCredentials.map((credential) => (
            <div key={credential.label} className="contents">
              <dt className="text-muted">{credential.label}</dt>
              <dd>
                <code className="font-mono">{credential.value}</code>
              </dd>
            </div>
          ))}
        </dl>
      )}
      {project.demoNote && (
        <p className={project.demoCredentials ? 'mt-2 text-muted' : 'text-muted'}>{project.demoNote}</p>
      )}
    </div>
  );
}
