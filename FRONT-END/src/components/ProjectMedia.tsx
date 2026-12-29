import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "../types";
import { prefersReducedMotion } from "../utils/media";
import ProjectImage from "./ProjectImage";

// A imagem aparece primeiro; o vídeo só é baixado e tocado quando chega perto da tela.
const ProjectMedia = ({ project }: { project: Project }) => {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(prefersReducedMotion());
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) element.pause();
        // Economia de bateria pode impedir o início: nesse caso fica a imagem.
        else if (!stopped.current) element.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const element = video.current!;
    stopped.current = !element.paused;
    if (element.paused) element.play().catch(() => {});
    else element.pause();
  }

  return (
    <div className="media border-line relative overflow-hidden rounded-2xl border">
      <ProjectImage project={project} className="aspect-[8/5] w-full" />
      {project.video && (
        <>
          <video
            ref={video}
            src={project.video}
            muted
            loop
            playsInline
            preload="none"
            aria-label={`Gravação do ${project.name} em uso`}
            onPlaying={() => {
              setStarted(true);
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${started ? "" : "opacity-0"}`}
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={`${playing ? "Pausar" : "Tocar"} gravação do ${project.name}`}
            className="absolute right-3 bottom-3 grid size-11 cursor-pointer place-items-center rounded-full bg-[#080b12cc] text-white hover:bg-[#080b12]"
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </>
      )}
    </div>
  );
};

export default ProjectMedia;
