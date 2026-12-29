import Image from 'next/image';
import { projectFilePath, type Screenshot } from '#/data/projects';
import { publicFileExists } from './publicFile';

/** Format des captures : une fenêtre de 1440 × 900 pixels. */
const WIDTH = 1440;
const HEIGHT = 900;

/**
 * Une capture d'écran de projet, si le fichier a été déposé ; sinon rien.
 *
 * Quand la capture existe dans les deux thèmes, les deux images sont dans la page et le CSS montre
 * celle qui contraste avec le thème du portfolio. L'autre, en `display: none`, n'est ni téléchargée
 * (chargement différé) ni lue par les lecteurs d'écran.
 */
export function ProjectScreenshot({ screenshot }: { screenshot: Screenshot }) {
  const { file, lightFile, alt } = screenshot;
  const hasLight = lightFile !== undefined && publicFileExists(projectFilePath(lightFile));
  const variants = hasLight
    ? [
        { src: projectFilePath(lightFile), visibility: 'light-site:hidden' },
        { src: projectFilePath(file), visibility: 'hidden light-site:block' },
      ]
    : [{ src: projectFilePath(file), visibility: '' }];

  return variants
    .filter(({ src }) => publicFileExists(src))
    .map(({ src, visibility }) => (
      <Image
        key={src}
        src={src}
        alt={alt}
        width={WIDTH}
        height={HEIGHT}
        className={`aspect-[16/10] w-full rounded-lg border border-border object-cover object-top ${visibility}`}
      />
    ));
}
