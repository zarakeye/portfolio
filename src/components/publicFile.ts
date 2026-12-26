import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Vrai si le fichier est présent dans public/. Vérifié à la construction : le site exporté
 * n'affiche que les images réellement déposées (photo, captures), sans lien cassé.
 */
export function publicFileExists(path: string): boolean {
  return existsSync(join(process.cwd(), 'public', path));
}
