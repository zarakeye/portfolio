import { BulletList, CaseStudy, type CaseStudySection, Decision } from '#/components/CaseStudy';
import { caseStudyMetadata } from '#/components/caseStudyMetadata';
import { ProjectScreenshot } from '#/components/ProjectScreenshot';
import { projectBySlug } from '#/data/projects';

const project = projectBySlug('react-table');

/** La doc du dépôt qui raconte l'évolution du composant. */
const EVOLUTION_DOC = `${project.links.find((link) => link.kind === 'code')?.href}/blob/main/docs/evolution.md`;

const introduction =
  "Ma première bibliothèque publiée sur npm : un tableau pour React, générique et typé. Écrit pour un projet, réutilisé dans un autre, il m'a appris ce que change le fait d'écrire du code pour quelqu'un d'autre.";

export const metadata = caseStudyMetadata(project, introduction);

const EXAMPLE = `<Table
  rows={employees}
  columns={[
    { property: 'lastName', displayName: 'Nom', type: 'string' },
    { property: 'city', displayName: 'Ville', type: 'string' },
  ]}
  defaultOrder={{ property: 'lastName', order: 'asc' }}
/>`;

const sections: CaseStudySection[] = [
  {
    id: 'besoin',
    title: 'Le besoin',
    content: (
      <>
        <p>
          Le projet HRnet demandait de remplacer un plugin jQuery par un composant React, publié à part. J&apos;ai
          choisi le tableau : c&apos;est la pièce centrale d&apos;une application de gestion, et elle revient dans
          presque tous les projets.
        </p>
        <p>
          La bibliothèque s&apos;est d&apos;abord appelée react-ts-tab-lib. Je l&apos;ai renommée fin 2026 : « react-table »
          dit mieux ce qu&apos;elle est, et @zarakeye réunira mes prochains paquets.
        </p>
        <ProjectScreenshot screenshot={project.screenshots[0]} />
      </>
    ),
  },
  {
    id: 'usage',
    title: "Ce qu'il fait",
    content: (
      <>
        <p>On lui donne des lignes et des colonnes. Il s&apos;occupe du tri, de la recherche et de la pagination :</p>
        <pre
          tabIndex={0}
          aria-label="Exemple d'utilisation"
          className="overflow-x-auto rounded-xl border border-border bg-card p-5 font-mono text-sm leading-relaxed"
        >
          <code>{EXAMPLE}</code>
        </pre>
        <p>
          Le composant est générique : TypeScript connaît la forme des lignes, et refuse une colonne qui n&apos;existe
          pas. Chaque colonne peut fournir son propre affichage, par exemple une image, un lien ou une date mise en
          forme.
        </p>
      </>
    ),
  },
  {
    id: 'decisions',
    title: 'Trois décisions techniques',
    content: (
      <>
        <Decision
          title={'Ne plus imposer de feuille de style'}
          problem={
            "La bibliothèque livrait son propre CSS, avec une règle de survol prioritaire sur tout. Elle s'appliquait à toute la page, et rendait inutiles les options de couleur que je proposais."
          }
          choice={
            "Plus aucune feuille de style. Le tableau n'utilise que des classes Tailwind, avec des valeurs par défaut que chaque projet peut remplacer."
          }
          price={
            'Le projet doit utiliser Tailwind, et lui indiquer où trouver la bibliothèque : une ligne de configuration, expliquée dans le README.'
          }
        />
        <Decision
          title={'Un paquet qui ne contient que le composant'}
          problem={
            "Le paquet publié pesait environ 900 Ko : il embarquait la démo, les tests compilés, des captures d'écran et une copie de ses dépendances."
          }
          choice={
            'Les dépendances sont déclarées, plus embarquées, et seuls le composant et ses types sont publiés : environ 54 Ko.'
          }
          price={
            'Une configuration de construction à part pour la démo, et un contrôle du contenu du paquet avant de publier.'
          }
        />
        <Decision
          title={'Un tableau utilisable au clavier'}
          problem={
            "Impossible de trier ou d'ouvrir une ligne sans souris. Et à chaque rendu, chaque élément recevait une clé React tirée au hasard : le tableau entier était reconstruit, même au simple survol d'une ligne."
          }
          choice={
            "De vrais boutons dans les en-têtes, le tri annoncé aux lecteurs d'écran, des lignes qui s'ouvrent avec Entrée. Les clés identifient maintenant les données : le focus reste en place après un tri."
          }
          price={
            'Les projets dont les tests cherchaient les anciens rôles des boutons doivent les adapter : le README explique comment.'
          }
        />
      </>
    ),
  },
  {
    id: 'reste',
    title: 'Ce qui reste à faire',
    content: (
      <>
        <BulletList
          items={[
            "Prévenir les lecteurs d'écran quand une recherche change le nombre de lignes affichées.",
            'La largeur des colonnes et le tri par plusieurs critères, si un projet en a besoin.',
          ]}
        />
        <p>
          Des tests automatisés couvrent le tri, la recherche, la pagination, le clavier et la mise à jour des lignes.
          Les dernières versions ont été préparées avec un agent IA.
        </p>
        <p>
          J&apos;ai gardé la trace de ce chemin, avec l&apos;ancien code et le nouveau :{' '}
          <a href={EVOLUTION_DOC} className="text-accent underline underline-offset-4">
            comment la table a évolué, et pourquoi
          </a>
          .
        </p>
      </>
    ),
  },
];

export default function ReactTableCaseStudy() {
  return <CaseStudy project={project} introduction={introduction} sections={sections} />;
}
