import { BulletList, CaseStudy, type CaseStudySection } from '#/components/CaseStudy';
import { caseStudyMetadata } from '#/components/caseStudyMetadata';
import { ProjectScreenshot } from '#/components/ProjectScreenshot';
import { projectBySlug } from '#/data/projects';

const project = projectBySlug('kasa');

const introduction =
  "Un site de location entre particuliers : une galerie d'annonces et la fiche de chaque logement. Un projet de formation sur les bases de React : composants, routes et partage des données.";

export const metadata = caseStudyMetadata(project, introduction);

const sections: CaseStudySection[] = [
  {
    id: 'projet',
    title: 'Le projet',
    content: (
      <>
        <p>
          L&apos;exercice consistait à démarrer l&apos;interface à partir de maquettes, sans attendre le serveur. Les
          vingt annonces viennent d&apos;un fichier JSON, lu comme le serait la réponse d&apos;une API.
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
            'Des composants réutilisables, dont un carrousel et des volets dépliants, partagés entre les fiches et la page « À propos ».',
            "Des annonces chargées une seule fois, puis partagées à toute l'application par un contexte React.",
            'Des styles Sass isolés par composant, avec des couleurs et des points de rupture écrits à un seul endroit.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'bugs',
    title: 'Deux bugs que personne ne voyait',
    content: (
      <>
        <p>
          En préparant ce portfolio, un logement ouvert directement par son adresse a donné une page 404. Depuis
          l&apos;accueil, pourtant, tout marchait.
        </p>
        <p>
          La fiche cherchait le logement avant la fin du chargement des annonces. Elle ne trouvait rien, notait une
          erreur, et ne l&apos;effaçait jamais. En passant par l&apos;accueil, les annonces étaient déjà là : le défaut
          restait invisible.
        </p>
        <p>
          Le second se cachait dans le carrousel. À chaque chargement, il notait les dimensions de la photo dans un
          état, et cet état relançait le chargement : des milliers de fois par seconde, sans rien de visible à
          l&apos;écran.
        </p>
        <p>
          Les deux avaient la même origine : un état de trop. La page déduit maintenant le logement des annonces et de
          l&apos;adresse, et le carrousel ne retient que le numéro de la photo. J&apos;en garde deux réflexes : un état
          qui peut se calculer n&apos;a pas besoin d&apos;exister, et une page se teste aussi par son adresse, pas
          seulement par le menu.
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
          Ces bugs ont été trouvés et corrigés fin 2026, avec un agent IA. Des tests automatisés les auraient révélés
          plus tôt : c&apos;est ce qui manque encore au projet.
        </p>
      </>
    ),
  },
];

export default function KasaCaseStudy() {
  return <CaseStudy project={project} introduction={introduction} sections={sections} />;
}
