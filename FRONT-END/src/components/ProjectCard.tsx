import { useRef } from "react";
import { Link } from "react-router";
import { useTilt } from "../animations/useTilt";
import type { Project } from "../types";
import ProjectImage from "./ProjectImage";

const ProjectCard = ({ project }: { project: Project }) => {
  const card = useRef<HTMLAnchorElement>(null);
  useTilt(card);

  return (
    <Link
      ref={card}
      to={`/projects/${project.slug}`}
      className="group border-line bg-panel hover:border-accent flex h-full flex-col overflow-hidden rounded-2xl border transition-colors"
    >
      <ProjectImage project={project} className="h-64 md:h-72" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-bold">{project.name}</h3>
        <p className="text-muted mt-2 leading-relaxed">{project.summary}</p>
        <p className="text-accent mt-4 font-mono text-sm">
          {project.technologies.join(", ")}
        </p>
        <span className="mt-auto pt-5 font-bold underline-offset-4 group-hover:underline">
          Ver detalhes
        </span>
      </div>
    </Link>
  );
};

export default ProjectCard;
