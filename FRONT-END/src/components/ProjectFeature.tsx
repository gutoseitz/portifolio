import { ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import type { Project } from "../types";
import ProjectMedia from "./ProjectMedia";

type Props = { project: Project; reversed: boolean };

const ProjectFeature = ({ project, reversed }: Props) => {
  return (
    <article className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
      <div className={`lg:col-span-7 ${reversed ? "lg:order-last" : ""}`}>
        <ProjectMedia project={project} />
      </div>
      <div className="lg:col-span-5">
        <h3 className="text-3xl font-bold tracking-tight md:text-4xl">
          {project.name}
        </h3>
        <p className="text-muted mt-4 text-lg leading-relaxed">
          {project.summary}
        </p>
        <p className="text-accent mt-4 font-mono text-sm leading-relaxed">
          {project.technologies.join(", ")}
        </p>
        {project.tests && (
          <p className="mt-5 flex gap-3 leading-relaxed">
            <ShieldCheck
              size={22}
              aria-hidden="true"
              className="text-accent mt-0.5 shrink-0"
            />
            <span>
              <strong>Com testes automáticos.</strong> {project.tests[0]}.
            </span>
          </p>
        )}
        <div className="mt-7 flex flex-wrap gap-3">
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noreferrer"
              aria-label={`Abrir o projeto ${project.name}`}
              className="bg-brand rounded-lg px-6 py-3 font-bold text-white hover:bg-blue-700"
            >
              Abrir o projeto
            </a>
          )}
          <Link
            to={`/projects/${project.slug}`}
            aria-label={`Como funciona o ${project.name}`}
            className="border-line hover:border-accent rounded-lg border px-6 py-3 font-bold"
          >
            Como funciona
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProjectFeature;
