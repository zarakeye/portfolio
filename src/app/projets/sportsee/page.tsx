import { BulletList, CaseStudy, type CaseStudySection, Decision } from '#/components/CaseStudy';
import { caseStudyMetadata } from '#/components/caseStudyMetadata';
import { ProjectScreenshot } from '#/components/ProjectScreenshot';
import { projectBySlug } from '#/data/projects';

const project = projectBySlug('sportsee');

const introduction =
  "Le tableau de bord d'une application de coaching sportif. Un projet de formation sur la visualisation de données, prolongé par la migration de son API vers MongoDB.";

export const metadata = caseStudyMetadata(project, introduction);

const sections: CaseStudySection[] = [
  {
    id: 'projet',
    title: 'Le projet',
    content: (
      <>
        <p>
          À partir d&apos;une maquette, il fallait construire la page de suivi d&apos;un sportif : son activité jour par
          jour, la durée de ses séances, ses performances par type d&apos;effort et son score du jour. L&apos;API était
          fournie par l&apos;école, avec des données écrites en dur.
        </p>
        <ProjectScreenshot screenshot={project.screenshots[0]} />
      </>
    ),
  },
  {
    id: 'fait',
    title: "Ce que j'ai fait",
    content: (
      <>
        <BulletList
          items={[
            'Quatre graphiques avec Recharts : des barres, une courbe, un radar et une jauge, chacun dans son composant.',
            "Une séparation nette : les graphiques ne connaissent pas l'API. Un hook par type de données passe par un service unique, et changer de source ne touche qu'un seul fichier.",
            "Un repli sur des données de démonstration : si l'API ne répond pas, le tableau de bord reste utilisable.",
          ]}
        />
      </>
    ),
  },
  {
    id: 'decision',
    title: 'Changer de base sans que personne ne le voie',
    content: (
      <>
        <Decision
          title={'De données en dur à MongoDB'}
          problem={"Après la formation, je voulais une vraie base derrière l'API, sans avoir à retoucher l'interface."}
          choice={
            "Quatre collections, avec un document par utilisateur. Chaque graphique affiche toutes les séances d'un coup : les ranger ensemble permet de tout lire en une fois. L'API a aussi son propre utilisateur, limité à sa base."
          }
          price={
            "Ce modèle convient tant que les séances restent peu nombreuses. Avec des années d'historique, il faudrait les séparer."
          }
        />
        <p>
          Pour être sûr de ne rien casser, les huit réponses de l&apos;API ont été enregistrées avant la migration, puis
          comparées après. Elles sont identiques, et l&apos;interface n&apos;a pas changé d&apos;une ligne.
        </p>
      </>
    ),
  },
  {
    id: 'suite',
    title: 'La suite',
    content: (
      <>
        <p>
          Cette migration date de fin 2026, et je l&apos;ai menée avec un agent IA. Il reste à écrire des tests, et à
          corriger une incohérence de l&apos;énoncé, conservée pour ne rien casser : le score du jour ne porte pas le
          même nom pour les deux utilisateurs.
        </p>
      </>
    ),
  },
];

export default function SportSeeCaseStudy() {
  return <CaseStudy project={project} introduction={introduction} sections={sections} />;
}
