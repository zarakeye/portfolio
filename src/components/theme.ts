/**
 * Le thème du site : sombre (tabac) par défaut, clair (crème) au choix du visiteur.
 * Le choix est retenu dans le navigateur, et appliqué avant l'affichage par THEME_SCRIPT,
 * pour qu'une page ne s'affiche jamais un instant dans le mauvais thème.
 */
export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'theme';

/** Lu dans <head>, avant tout rendu. Le stockage peut être indisponible : on garde alors le sombre. */
export const THEME_SCRIPT = `try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='light')document.documentElement.dataset.theme='light'}catch(e){}`;
