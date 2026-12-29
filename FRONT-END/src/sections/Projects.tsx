import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useState } from "react";
import ProjectFeature from "../components/ProjectFeature";
import Section from "../components/Section";
import { categories, projects } from "../data/projects";
import type { Category } from "../types";

const Projects = () => {
  const [filter, setFilter] = useState<Category | "Todos">("Todos");
  const shown =
    filter === "Todos"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  // A página muda de altura com o filtro: as animações de baixo precisam da posição nova.
  useEffect(() => ScrollTrigger.refresh(), [filter]);

  return (
    <Section id="projetos" title="Projetos que saíram do papel">
      <div
        role="group"
        aria-label="Filtrar projetos"
        className="mb-8 flex flex-wrap gap-2"
      >
        {(["Todos", ...categories] as const).map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className={`cursor-pointer rounded-lg border px-4 py-2.5 ${filter === category ? "border-brand bg-brand text-white" : "border-line hover:border-accent"}`}
          >
            {category}
          </button>
        ))}
      </div>
      <ul className="space-y-16 md:space-y-28">
        {shown.map((project, index) => (
          <li key={project.slug} data-reveal>
            <ProjectFeature project={project} reversed={index % 2 === 1} />
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Projects;
