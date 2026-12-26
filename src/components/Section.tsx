import type { ReactNode } from 'react';
import type { SectionId } from '#/data/sections';
import { SECTIONS } from '#/data/sections';

/** Une section de la page : son titre vient de la liste des sections, comme le menu. */
export function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const { title } = SECTIONS.find((section) => section.id === id)!;
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className="reveal mx-auto max-w-5xl px-6 py-16">
      <h2 id={`${id}-titre`} className="mb-8 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
