import { FeaturedProject } from '#/components/FeaturedProject';
import { Portrait } from '#/components/Portrait';
import { ProjectCard } from '#/components/ProjectCard';
import { Section } from '#/components/Section';
import { Skills } from '#/components/Skills';
import { PROFILE } from '#/data/profile';
import { FEATURED_PROJECT, TRAINING_PROJECTS } from '#/data/projects';

const CONTACTS = [
  { label: 'E-mail', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/stephanebazze',
    href: PROFILE.linkedin,
  },
  { label: 'GitHub', value: 'github.com/zarakeye', href: PROFILE.github },
];

export default function Home() {
  return (
    <>
      <div className="relative overflow-hidden">
        {/* Lueurs cuivrées derrière l'en-tête : pur décor. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-0 size-[32rem] rounded-full bg-accent/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-24 size-80 rounded-full bg-accent/5 blur-3xl"
        />
        <div className="relative mx-auto flex max-w-5xl flex-col-reverse items-start gap-10 px-6 pb-16 pt-16 sm:flex-row sm:items-center sm:pt-28">
          <div className="flex-1">
            <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-7xl">{PROFILE.name}</h1>
            <p className="mt-3 text-xl font-medium text-accent">{PROFILE.role}</p>
            <p className="mt-6 text-lg">{PROFILE.summary}</p>
            <p className="mt-4 text-muted">{PROFILE.introduction}</p>
            <ul aria-label="Ce que je recherche" className="mt-6 flex flex-wrap gap-2 text-sm">
              {PROFILE.lookingFor.map((item) => (
                <li key={item} className="rounded-full bg-card px-3 py-1 ring-1 ring-border">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projets"
                className="rounded-md bg-accent px-5 py-2.5 font-medium text-accent-fg hover:opacity-90"
              >
                Voir mes projets
              </a>
              <a
                href="#contact"
                className="rounded-md border border-border px-5 py-2.5 font-medium hover:border-accent"
              >
                Me contacter
              </a>
            </div>
          </div>
          <Portrait />
        </div>
      </div>

      <Section id="projets">
        <FeaturedProject project={FEATURED_PROJECT} />
        <h3 className="mb-6 mt-20 font-display text-2xl font-semibold">Projets de formation</h3>
        <p className="mb-8 max-w-3xl text-muted">
          Réalisés pendant ma formation chez OpenClassrooms, sur des cas inspirés de vrais besoins. En décembre 2026, je
          les ai repris : sécurité, mises à jour, et un hébergement sur mon propre serveur.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {TRAINING_PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section id="parcours">
        <div className="max-w-3xl space-y-4">
          {PROFILE.background.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="competences">
        <p className="mb-8 max-w-3xl text-muted">Chaque technologie, avec les projets où je l&apos;ai employée.</p>
        <Skills />
      </Section>

      <Section id="contact">
        <p className="mb-6 max-w-3xl">
          Une offre, une question sur un projet, ou l&apos;envie d&apos;échanger : écrivez-moi, je réponds rapidement.
        </p>
        <dl className="grid max-w-xl grid-cols-[auto_1fr] gap-x-6 gap-y-3">
          {CONTACTS.map((contact) => (
            <div key={contact.label} className="contents">
              <dt className="text-muted">{contact.label}</dt>
              <dd>
                <a href={contact.href} className="font-medium text-accent underline underline-offset-4">
                  {contact.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
