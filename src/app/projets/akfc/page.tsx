import type { Metadata } from 'next';
import { BulletList, CaseStudy, type CaseStudySection, Decision } from '#/components/CaseStudy';
import { ProjectScreenshot } from '#/components/ProjectScreenshot';
import { FEATURED_PROJECT } from '#/data/projects';
import { PROFILE } from '#/data/profile';

const [homeScreenshot, libraryScreenshot, galleryScreenshot] = FEATURED_PROJECT.screenshots;

const introduction =
  "Un site vitrine et une plateforme de gestion pour une association d'arts martiaux. Je l'ai conçu et construit seul, bénévolement, du modèle de données au déploiement. Voici les choix qui ont compté, et ce qu'ils m'ont coûté.";

export const metadata: Metadata = {
  title: `Étude de cas : ${FEATURED_PROJECT.name} — ${PROFILE.name}`,
  description: introduction,
  alternates: { canonical: '/projets/akfc/' },
};

const sections: CaseStudySection[] = [
  {
    id: 'besoin',
    title: 'Le besoin',
    content: (
      <>
        <p>
          L&apos;AKFC, l&apos;Association Kung Fu Chambéry, est le club dont je suis membre. Il lui fallait un site que
          ses administrateurs puissent faire vivre eux-mêmes, sans m&apos;appeler pour changer un horaire ou publier une
          actualité.
        </p>
        <p>
          Il lui fallait aussi un endroit à lui pour le reste : les documents, les échanges entre membres, et surtout
          les photos des cours et des stages, où apparaissent des mineurs.
        </p>
      </>
    ),
  },
  {
    id: 'construit',
    title: "Ce que j'ai construit",
    content: (
      <>
        <BulletList
          items={[
            "Une vitrine publique : disciplines, agenda, galeries, actualités. Les pages se composent bloc par bloc, depuis l'administration.",
            'Un espace membre : documents partagés, commentaires, sondages, espaces de travail par groupe.',
            "Une administration complète : membres, cours, stages, demandes reçues, et une médiathèque qui se manipule comme l'explorateur de fichiers d'un ordinateur.",
          ]}
        />
        <ProjectScreenshot screenshot={homeScreenshot} />
        <ProjectScreenshot screenshot={libraryScreenshot} />
        <p>
          Tout est en TypeScript, dans un seul dépôt : Next.js et React pour l&apos;interface, tRPC et Prisma sur
          PostgreSQL pour le serveur, Docker pour la mise en ligne. Chaque modification poussée passe la vérification
          des types, puis les tests unitaires, les tests d&apos;intégration sur une vraie base et les tests de bout en
          bout.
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
          title="Des formulaires partagés entre le client et le serveur"
          problem="En formation, j'avais appris à tout gérer dans le navigateur, avec un appel à une API à la fin. Sur un site plein de formulaires, la vérité se disperse entre le client et le serveur."
          choice="Le client s'occupe du confort, avec React Hook Form et un retour immédiat champ par champ. Le serveur décide, dans une server action qui revalide tout. Quand le contenu est un objet, comme une page composée de blocs, un FormData ne peut pas le transporter : j'utilise alors une mutation tRPC."
          price="Deux chemins à connaître, et une validation des deux côtés. Pour les formulaires riches, le schéma est écrit une seule fois, dans un paquet partagé par l'interface et le serveur."
        />
        <Decision
          title="Quitter Cloudinary pour un seul stockage"
          problem="Les images étaient chez Cloudinary, les autres fichiers chez Cloudflare R2. Je construisais l'arborescence des dossiers à partir de l'identifiant des images, or les nouveaux comptes Cloudinary ne fonctionnent plus ainsi. Des erreurs revenaient sans cesse, et je voulais que les données des membres restent en Europe."
          choice="Tout migrer vers R2, dans un espace de stockage limité à l'Union européenne. Les fichiers ne sont jamais publics : ils passent par des liens signés ou par le serveur, qui vérifie les droits."
          price="Une migration complète, et une structure de données à revoir : l'identité d'un fichier est désormais séparée de son nom affiché. Et une limite à dire : les données sont en Europe, mais Cloudflare reste une entreprise américaine."
        />
        <Decision
          title="Des droits qui viennent des groupes"
          problem="Le club voulait des espaces partagés : le bureau, un cours, les adolescents du jeudi. Avec un rôle global, pouvoir modifier un espace revenait à pouvoir modifier partout."
          choice="Les droits viennent de l'appartenance à un groupe, en lecture ou en écriture, et ne valent que dans son espace. Les groupes forment un arbre : un membre accède aussi aux groupes que le sien contient, jamais à ses voisins. Être administrateur, c'est appartenir au groupe du même nom."
          price="Chaque contrôle remonte la hiérarchie. Et l'héritage est le genre de règle qu'on casse sans le voir : des tests d'intégration le vérifient sur une vraie base."
        />
      </>
    ),
  },
  {
    id: 'droit-image',
    title: "Le défi : le droit à l'image",
    content: (
      <>
        <p>
          Une photo de groupe, dix personnes, dix autorisations différentes. L&apos;une accepte la galerie des membres
          mais pas les réseaux sociaux, une autre n&apos;a pas encore répondu, une troisième est mineure. Vérifier tout
          cela à la main, à chaque publication, ne tient pas longtemps.
        </p>
        <p>
          Chaque membre choisit donc usage par usage : espace membres, site public, réseaux sociaux, imprimés, presse.
          Pour un mineur, c&apos;est son parent qui répond, par un lien reçu par e-mail. On indique ensuite qui apparaît
          sur chaque photo, et l&apos;application compare.
        </p>
        <ProjectScreenshot screenshot={galleryScreenshot} />
        <p>
          Un refus bloque l&apos;enregistrement de la galerie. Et si quelqu&apos;un change d&apos;avis plus tard, la
          photo disparaît du site d&apos;elle-même, sans qu&apos;on touche à la galerie. Le contrôle a lieu sur le
          serveur : l&apos;écran explique la règle, il ne la garantit pas.
        </p>
      </>
    ),
  },
  {
    id: 'accessibilite',
    title: "L'accessibilité",
    content: (
      <>
        <p>
          Je viens du médico-social et du handicap : l&apos;accessibilité n&apos;est pas une case à cocher en fin de
          projet. Dans AKFC, cela donne :
        </p>
        <BulletList
          items={[
            "un lien « Aller au contenu », des menus qui s'ouvrent au clavier, un focus toujours visible ;",
            "un nom pour chaque bouton sans texte, et des erreurs de saisie annoncées aux lecteurs d'écran ;",
            "des animations qui s'effacent quand le visiteur demande à les réduire ;",
            "des tests qui cherchent les éléments par leur rôle et leur nom, comme un lecteur d'écran : si un bouton perd son nom, le test échoue.",
          ]}
        />
        <p>
          Il reste à le mesurer : AKFC n&apos;a pas encore de contrôle automatique avec axe, ni d&apos;audit RGAA.
          C&apos;est la prochaine étape. Ce portfolio, lui, passe déjà par axe à chaque modification.
        </p>
      </>
    ),
  },
  {
    id: 'ia',
    title: "Le rôle de l'IA",
    content: (
      <>
        <p>
          Une part conséquente du code a été écrite avec un agent IA, et je l&apos;assume. J&apos;étais seul, sur mon
          temps libre, et le projet allait bien au-delà de ma formation.
        </p>
        <p>
          Je m&apos;en suis servi pour réfléchir, me documenter, coder et relire. Les entités, leurs relations, les
          choix techniques, ce qu&apos;on garde et ce qu&apos;on défait : c&apos;est moi qui décide. Un exemple :
          l&apos;agent avait ajouté les documents non lus à la cloche de notifications. J&apos;ai jugé que ce
          n&apos;était pas leur place, fait défaire le travail, et le signal est passé sur l&apos;entrée « Documents »
          du menu.
        </p>
        <p>
          Rien n&apos;entre dans le projet sans passer la vérification des types et les tests. Et pour être sûr de
          comprendre ce qui est écrit, tout le projet est documenté, chapitre par chapitre : c&apos;est mon support pour
          reprendre chaque partie et pouvoir l&apos;expliquer.
        </p>
      </>
    ),
  },
  {
    id: 'autrement',
    title: 'Ce que je ferais autrement',
    content: (
      <>
        <p>
          C&apos;était mon premier projet de cette taille. Les bonnes questions me sont parfois venues tard, et je suis
          souvent revenu sur mes pas. Aujourd&apos;hui, je les poserais dès le premier jour :
        </p>
        <BulletList
          items={[
            "Les tests. Je les ai ajoutés vers la fin, et ils m'ont montré ce que j'aurais gagné à les écrire plus tôt.",
            'Le RGPD. Dès qu’on utilise l’image de personnes, et plus encore de mineurs, il façonne le modèle de données.',
            'Le stockage. Où sont les données, et de quelle juridiction dépendent-elles ?',
            "Le thème sombre. J'ai dû reprendre après coup toutes les couleurs écrites en dur.",
          ]}
        />
        <p>
          Il m&apos;a surtout manqué des collègues pour relire mon code et contester mes choix. C&apos;est ce que je
          viens chercher dans une équipe.
        </p>
      </>
    ),
  },
];

export default function AkfcCaseStudy() {
  return <CaseStudy project={FEATURED_PROJECT} introduction={introduction} sections={sections} />;
}
