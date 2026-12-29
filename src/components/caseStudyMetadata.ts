import type { Metadata } from 'next';
import { PROFILE } from '#/data/profile';
import { caseStudyPath, projectFilePath, type Project } from '#/data/projects';

/** Titre, description, adresse et aperçu de partage d'une étude de cas, déduits du projet et de son introduction. */
export function caseStudyMetadata(project: Project, introduction: string): Metadata {
  const title = `Étude de cas : ${project.name} — ${PROFILE.name}`;
  const path = caseStudyPath(project);
  // L'image d'aperçu : la première capture du projet.
  const images = project.screenshots.slice(0, 1).map((shot) => ({ url: projectFilePath(shot.file), alt: shot.alt }));
  return {
    title,
    description: introduction,
    alternates: { canonical: path },
    openGraph: { title, description: introduction, url: path, locale: 'fr_FR', type: 'article', images },
  };
}
