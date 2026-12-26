import Image from 'next/image';
import { PROFILE } from '#/data/profile';
import { publicFileExists } from './publicFile';

const PHOTO = '/photo.jpg';

/**
 * Ma photo, si public/photo.jpg existe (elle n'est jamais générée ni transformée : c'est le
 * fichier déposé tel quel) ; sinon mes initiales, pour que le site reste complet sans elle.
 * Le test a lieu à la construction : le site exporté ne contient que l'un ou l'autre.
 */
export function Portrait() {
  const className = 'size-36 shrink-0 rounded-full border-4 border-accent shadow-xl shadow-black/30 sm:size-48';
  if (publicFileExists(PHOTO)) {
    return (
      <Image
        src={PHOTO}
        alt={`Portrait de ${PROFILE.name}`}
        width={352}
        height={352}
        priority
        className={`${className} object-cover`}
      />
    );
  }
  const initials = PROFILE.name
    .split(' ')
    .map((word) => word[0])
    .join('');
  return (
    <div
      aria-hidden="true"
      className={`${className} flex items-center justify-center bg-card font-display text-5xl font-semibold text-accent`}
    >
      {initials}
    </div>
  );
}
