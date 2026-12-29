import { projectFilePath, type ProjectVideo as Video } from '#/data/projects';
import { publicFileExists } from './publicFile';
import { VideoPlayer } from './VideoPlayer';

/**
 * La vidéo de démonstration d'un projet, si le fichier a été déposé ; sinon rien. Elle est muette :
 * sa description écrite, dépliable, dit la même chose à qui ne la voit pas.
 */
export function ProjectVideo({ video, projectName }: { video: Video; projectName: string }) {
  const src = projectFilePath(video.file);
  if (!publicFileExists(src)) return null;
  return (
    <div>
      <VideoPlayer
        src={src}
        poster={projectFilePath(video.poster)}
        name={`Vidéo de démonstration : ${projectName}`}
        duration={video.duration}
      />
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted underline-offset-4 hover:text-fg hover:underline">
          Lire la description de la vidéo
        </summary>
        <ol className="mt-3 list-decimal space-y-2 pl-5 marker:text-accent">
          {video.transcript.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </details>
    </div>
  );
}
