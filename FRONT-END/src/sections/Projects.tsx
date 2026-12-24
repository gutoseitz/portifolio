import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import Section from "../components/Section";
import { categories, projects } from "../data/projects";
import type { Category } from "../types";

const Projects = () => {
  const [filter, setFilter] = useState<Category | "Todos">("Todos");
  const shown =
    filter === "Todos"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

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
      <ul className="grid gap-5 md:grid-cols-6">
        {shown.map((project, index) => (
          <li
            key={project.slug}
            data-reveal
            className={
              shown.length % 2 === 1 && index === shown.length - 1
                ? "md:col-span-6"
                : "md:col-span-3"
            }
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Projects;
