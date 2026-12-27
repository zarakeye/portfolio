import type { Metadata } from 'next';
import { BulletList, CaseStudy, type CaseStudySection, Decision } from '#/components/CaseStudy';
import { ProjectScreenshot } from '#/components/ProjectScreenshot';
import { PROFILE } from '#/data/profile';
import { projectBySlug } from '#/data/projects';

const project = projectBySlug('hrnet');
const table = projectBySlug('react-ts-tab-lib');

const introduction =
  "Un projet de formation, devenu une application complète. J'y ai migré une interface jQuery vers React, publié ma première bibliothèque sur npm, puis écrit une API. Fin 2026, je l'ai repris pour le rendre digne d'une mise en production.";

export const metadata: Metadata = {
  title: `Étude de cas : ${project.name} — ${PROFILE.name}`,
  description: introduction,
  alternates: { canonical: '/projets/hrnet/' },
};

const sections: CaseStudySection[] = [
  {
    id: 'depart',
    title: 'Le point de départ',
    content: (
      <>
        <p>
          Wealth Health, une société fictive, gère ses employés avec une vieille application interne écrite en jQuery.
          Le projet de formation consistait à la réécrire en React, et à remplacer l&apos;un de ses plugins jQuery par
          un composant à moi, publié sur npm.
        </p>
        <p>
          Le projet s&apos;arrêtait au front, avec des données locales. J&apos;ai voulu aller plus loin : une vraie base
          de données, et une API écrite par moi pour m&apos;exercer au back-end.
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
            "L'interface : lister, chercher, créer, modifier et supprimer des fiches d'employés, en React et TypeScript, avec un état global géré par Zustand.",
            "L'API : Express et TypeScript, avec Prisma sur PostgreSQL. Les données reçues sont validées par Zod, et l'accès est protégé par un jeton.",
            "Un cache local chiffré, et une notification quand quelqu'un d'autre a modifié la liste.",
          ]}
        />
        <ProjectScreenshot screenshot={project.screenshots[0]} />
      </>
    ),
  },
  {
    id: 'bibliotheque',
    title: 'Publier un composant sur npm',
    content: (
      <>
        <p>
          Le tableau de la capture, c&apos;est{' '}
          <a href={table.links[0].href} className="text-accent underline underline-offset-4">
            {table.name}
          </a>
          , ma bibliothèque : tri, recherche, pagination, et un typage qui connaît les colonnes. Elle sert aussi dans
          AKFC.
        </p>
        <p>
          Tant qu&apos;un composant ne sert qu&apos;à un projet, ses défauts restent cachés. En faisant évoluer le mien
          pour deux applications, j&apos;ai découvert qu&apos;il imposait ses couleurs de survol à toute la page, et que
          son paquet contenait la démo, les tests compilés et une deuxième copie de ses dépendances. La version actuelle
          n&apos;impose plus aucune feuille de style, et le paquet est passé d&apos;environ 900&nbsp;Ko à 54&nbsp;Ko.
        </p>
      </>
    ),
  },
  {
    id: 'reprise',
    title: 'La reprise de décembre 2026',
    content: (
      <>
        <p>
          Avant de montrer ce projet, je l&apos;ai passé en revue avec un agent IA. Il fonctionnait, mais il
          n&apos;était pas prêt pour la production :
        </p>
        <BulletList
          items={[
            'les jetons de connexion apparaissaient dans les journaux du serveur ;',
            'les routes des employés ne vérifiaient pas toujours le jeton, et rien ne limitait les essais de mot de passe ;',
            "le mot de passe était enregistré dans le navigateur, juste à côté du cache qu'il chiffrait ;",
            "la base évoluait sans historique, et une erreur de configuration ne se voyait qu'à l'usage.",
          ]}
        />
        <p>
          Tout cela est corrigé, et l&apos;application tourne désormais sur mon propre serveur, derrière Caddy. La
          reprise s&apos;est faite étape par étape, toujours avec l&apos;agent&nbsp;: chaque changement était vérifié
          sur le serveur avant de passer au suivant.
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
          title="Ne plus poser la clé sur la serrure"
          problem="La liste des employés est gardée chiffrée dans le navigateur, pour s'afficher plus vite. Mais le mot de passe qui sert de clé était enregistré au même endroit : le chiffrement ne protégeait rien."
          choice="Le mot de passe ne vit plus qu'en mémoire. Chaque écriture du cache utilise un sel et un vecteur d'initialisation neufs."
          price="Après un rechargement de la page, le cache est illisible jusqu'à la prochaine saisie du mot de passe : la liste vient alors de l'API, un peu moins vite."
        />
        <Decision
          title="Donner un historique à une base qui existe déjà"
          problem="La base avait été créée avec « prisma db push », pratique pour débuter, mais sans aucune trace des changements. Repartir de zéro aurait effacé les données."
          choice="Une migration de départ, générée depuis le schéma, puis déclarée « déjà appliquée » sur la base en place. Depuis, chaque évolution est un fichier SQL relu et versionné, appliqué au démarrage."
          price="Si une migration échoue, l'API refuse de démarrer. C'est voulu : mieux vaut une panne visible qu'une base incohérente."
        />
        <Decision
          title="Une démo ouverte, sans risque"
          problem="Un recruteur doit pouvoir tout essayer, y compris supprimer. Mais le suivant doit retrouver une application en bon état."
          choice="Des employés fictifs, un mot de passe affiché sur ce portfolio, et une remise à zéro automatique chaque nuit."
          price="Entre deux remises à zéro, vous verrez peut-être les essais du visiteur précédent."
        />
      </>
    ),
  },
  {
    id: 'reste',
    title: 'Ce qui reste à faire',
    content: (
      <BulletList
        items={[
          "Des tests automatisés. Il n'y en a pas encore ici, alors que la bibliothèque et AKFC en ont. Je commencerais par la connexion et les formulaires.",
          "De vrais comptes. L'accès repose sur un mot de passe partagé : suffisant pour une démo, pas pour un service RH.",
        ]}
      />
    ),
  },
];

export default function HrnetCaseStudy() {
  return <CaseStudy project={project} introduction={introduction} sections={sections} />;
}
