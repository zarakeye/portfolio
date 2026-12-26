import type { Technology } from '#/data/technologies';

export function TechList({ stack, label }: { stack: Technology[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {stack.map((technology) => (
        <li key={technology} className="rounded-full border border-border px-3 py-0.5 text-sm text-muted">
          {technology}
        </li>
      ))}
    </ul>
  );
}
