import Image from 'next/image';
import { screenshotPath, type Screenshot } from '#/data/projects';
import { publicFileExists } from './publicFile';

/** Format des captures : une fenêtre de 1440 × 900 pixels. */
const WIDTH = 1440;
const HEIGHT = 900;

/** Une capture d'écran de projet, si le fichier a été déposé ; sinon rien. */
export function ProjectScreenshot({ screenshot, priority = false }: { screenshot: Screenshot; priority?: boolean }) {
  const src = screenshotPath(screenshot);
  if (!publicFileExists(src)) return null;
  return (
    <Image
      src={src}
      alt={screenshot.alt}
      width={WIDTH}
      height={HEIGHT}
      priority={priority}
      sizes="(min-width: 1024px) 960px, 100vw"
      className="aspect-[16/10] w-full rounded-lg border border-border object-cover object-top"
    />
  );
}
