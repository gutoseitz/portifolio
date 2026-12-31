import { ShieldCheck, X } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import type { Project } from "../types";
import ArchitectureFlow from "./ArchitectureFlow";
import ProjectImage from "./ProjectImage";

type Props = { project: Project; onClose: () => void };

const ProjectModal = ({ project, onClose }: Props) => {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === dialog.current && onClose()}
      className="modal border-line bg-panel text-ink m-auto max-h-[90dvh] w-[min(56rem,calc(100%-2rem))] overflow-y-auto overscroll-contain rounded-2xl border"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar"
        className="bg-night/85 hover:text-accent sticky top-3 z-10 float-right mr-3 -mb-11 grid size-11 cursor-pointer place-items-center rounded-full"
      >
        <X size={22} />
      </button>
      <ProjectImage project={project} className="h-56 md:h-96" />
      <div className="p-6 md:p-10">
        <h2 id="project-title" className="text-3xl font-bold md:text-4xl">
          {project.name}
        </h2>
        <p className="text-accent mt-3 font-mono text-sm">
          {project.technologies.join(", ")}
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold">O problema</h3>
            <p className="text-muted mt-3 leading-relaxed">{project.problem}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">O que faz</h3>
            <ul className="text-muted marker:text-accent mt-3 list-disc space-y-2 pl-5">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
        <ArchitectureFlow steps={project.architecture} />
        {project.tests && (
          <div className="mt-8">
            <h3 className="text-xl font-bold">O que os testes conferem</h3>
            <ul className="text-muted mt-3 grid gap-3 md:grid-cols-2 md:gap-x-8">
              {project.tests.map((test) => (
                <li key={test} className="flex gap-3">
                  <ShieldCheck
                    size={20}
                    aria-hidden="true"
                    className="text-accent mt-0.5 shrink-0"
                  />
                  {test}
                </li>
              ))}
            </ul>
          </div>
        )}
        {project.note && <p className="text-muted mt-8">{project.note}</p>}
        {(project.website || project.repository) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noreferrer"
                className="bg-brand rounded-lg px-6 py-3 font-bold text-white hover:bg-blue-700"
              >
                Abrir o projeto
              </a>
            )}
            {project.fullVersion && (
              <a
                href={project.fullVersion}
                target="_blank"
                rel="noreferrer"
                className="border-line hover:border-accent rounded-lg border px-6 py-3 font-bold"
              >
                Abrir versão com servidor
              </a>
            )}
            {project.repository && (
              <a
                href={project.repository}
                target="_blank"
                rel="noreferrer"
                className="border-line hover:border-accent rounded-lg border px-6 py-3 font-bold"
              >
                Ver código no GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </dialog>
  );
};

export default ProjectModal;
