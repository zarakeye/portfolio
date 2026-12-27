import type { Metadata } from 'next';
import { PROFILE } from '#/data/profile';
import { caseStudyPath, type Project } from '#/data/projects';

/** Titre, description et adresse canonique d'une étude de cas, déduits du projet et de son introduction. */
export function caseStudyMetadata(project: Project, introduction: string): Metadata {
  return {
    title: `Étude de cas : ${project.name} — ${PROFILE.name}`,
    description: introduction,
    alternates: { canonical: caseStudyPath(project) },
  };
}
