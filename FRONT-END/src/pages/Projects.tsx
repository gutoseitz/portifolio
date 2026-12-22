import Header from "../components/Header";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/profile";

const Projects = () => {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="mb-10 text-4xl font-extrabold tracking-tight md:text-6xl">
          Projetos
        </h1>
        <div className="flex flex-col gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </main>
    </>
  );
};

export default Projects;
