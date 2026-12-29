'use client';

import { useRef, useState } from 'react';

/**
 * Une vidéo qui ne démarre qu'à la demande : tant qu'on n'a pas cliqué, seule l'affiche est
 * téléchargée (`preload="none"`). Le grand bouton cède ensuite la place aux commandes du navigateur.
 */
export function VideoPlayer({
  src,
  poster,
  name,
  duration,
}: {
  src: string;
  poster: string;
  name: string;
  /** La durée, telle qu'on l'affiche : « 1 min 37 ». */
  duration: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    // Le bouton va disparaître : le curseur clavier passe à la vidéo au lieu de se perdre.
    videoRef.current?.focus();
    // Un refus du navigateur n'est pas une erreur : les commandes sont là pour relancer.
    videoRef.current?.play().catch(() => undefined);
  };

  return (
    <div className="relative overflow-hidden rounded-lg border border-border">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={name}
        controls={started}
        tabIndex={started ? 0 : -1}
        preload="none"
        muted
        playsInline
        className="aspect-video w-full"
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-black/35 transition-colors hover:bg-black/20 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-accent"
        >
          <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 py-2 text-sm font-semibold sm:gap-3 sm:px-6 sm:py-3 sm:text-base text-accent-fg shadow-xl motion-safe:transition-transform motion-safe:group-hover:scale-105">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
              <path d="M7 4.5v15l12.5-7.5z" />
            </svg>
            Voir la démo en vidéo ({duration})
          </span>
        </button>
      )}
    </div>
  );
}
