import { BulletList, CaseStudy, type CaseStudySection, Decision } from '#/components/CaseStudy';
import { caseStudyMetadata } from '#/components/caseStudyMetadata';
import { ProjectScreenshot } from '#/components/ProjectScreenshot';
import { projectBySlug } from '#/data/projects';

const project = projectBySlug('argentbank');

const introduction =
  "L'espace client d'une banque en ligne fictive : connexion, session et profil modifiable. Un projet de formation centré sur l'état partagé d'une application, et sur le dialogue avec une API.";

export const metadata = caseStudyMetadata(project, introduction);

const sections: CaseStudySection[] = [
  {
    id: 'projet',
    title: 'Le projet',
    content: (
      <>
        <p>
          La formation le découpait en deux temps. D&apos;abord, construire l&apos;application React à partir de
          maquettes, et la relier à une API fournie par l&apos;école. Ensuite, imaginer les échanges dont la banque
          aurait besoin pour afficher les transactions, avant que le serveur n&apos;existe.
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
            'Un état global avec Redux Toolkit : connexion, profil, modification et déconnexion tiennent dans une seule tranche, avec des erreurs typées.',
            "Des pages protégées dans les deux sens : sans connexion, le profil renvoie à l'accueil ; une fois connecté, la page de connexion renvoie au profil.",
            'Un jeton de session gardé dans un cookie que le JavaScript de la page ne peut pas lire. Un script injecté ne pourrait donc pas le voler.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'decisions',
    title: 'Deux décisions à expliquer',
    content: (
      <>
        <Decision
          title={"Décrire l'API avant de la coder"}
          problem={
            "L'interface des transactions dépend d'un serveur qui n'existe pas encore. Attendre bloque tout le monde."
          }
          choice={
            "Un contrat écrit en Swagger : les adresses, les paramètres, les données attendues. L'équipe du serveur et celle de l'interface peuvent avancer en même temps. Il se consulte dans l'application, à la page /swagger."
          }
          price={"Un contrat se tient à jour : s'il s'éloigne du code, il trompe au lieu d'aider."}
        />
        <Decision
          title={'Refuser de démarrer plutôt que démarrer mal'}
          problem={
            "L'API fournie signait les jetons avec une clé par défaut si la configuration était incomplète. Cette clé était écrite dans le code : n'importe qui aurait pu fabriquer un jeton valide."
          }
          choice={
            "Les réglages obligatoires sont vérifiés au lancement. S'il en manque un, le serveur s'arrête et dit lequel."
          }
          price={'Une mise en ligne un peu plus exigeante, pour une faille qui ne peut plus passer inaperçue.'}
        />
      </>
    ),
  },
  {
    id: 'reprise',
    title: 'La reprise, et la suite',
    content: (
      <>
        <p>
          Fin 2026, j&apos;ai repris l&apos;ensemble avec un agent IA pour l&apos;héberger sur mon serveur : API en
          conteneur, HTTPS, et comptes de démonstration recréés chaque nuit.
        </p>
        <p>Il reste à écrire des tests, et à réaliser les transactions décrites dans le contrat.</p>
      </>
    ),
  },
];

export default function ArgentBankCaseStudy() {
  return <CaseStudy project={project} introduction={introduction} sections={sections} />;
}
