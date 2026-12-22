import type { Project } from "../data/profile";

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <article className="border-line bg-panel grid overflow-hidden rounded-lg border md:grid-cols-2">
      {project.image && (
        <div className="flex min-h-64 items-center justify-center bg-[#161410] p-8">
          <img src={project.image} alt={`Logo ${project.name}`} />
        </div>
      )}
      <div className="flex flex-col items-start gap-4 p-6 md:p-10">
        <h2 className="text-2xl font-bold">{project.name}</h2>
        <p className="text-muted leading-relaxed">{project.description}</p>
        <p className="text-muted font-mono text-sm">
          {project.technologies.join(", ")}
        </p>
        {(project.website || project.repository) && (
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noreferrer"
                className="text-accent font-bold underline underline-offset-4"
              >
                Ver site
              </a>
            )}
            {project.repository && (
              <a
                href={project.repository}
                target="_blank"
                rel="noreferrer"
                className="text-accent font-bold underline underline-offset-4"
              >
                Ver código no GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
