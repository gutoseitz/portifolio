import { useEffect, useRef } from "react";
import { useMatch, useNavigate } from "react-router";
import { usePageAnimations } from "../animations/usePageAnimations";
import CursorRing from "../components/CursorRing";
import FloatingContact from "../components/FloatingContact";
import Header from "../components/Header";
import ProjectModal from "../components/ProjectModal";
import { projects } from "../data/projects";
import About from "../sections/About";
import Contact from "../sections/Contact";
import GitHubActivity from "../sections/GitHubActivity";
import Hero from "../sections/Hero";
import Projects from "../sections/Projects";
import Stack from "../sections/Stack";
import Terminal from "../sections/Terminal";

// Os endereços antigos continuam valendo e levam à seção certa.
function initialSection() {
  if (window.location.hash) return window.location.hash.slice(1);
  if (window.location.pathname.includes("/projects")) return "projetos";
  if (window.location.pathname.includes("/contact")) return "contato";
}

const Home = () => {
  const page = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const match = useMatch("/projects/:slug");
  const project = projects.find(({ slug }) => slug === match?.params.slug);

  usePageAnimations(page);

  useEffect(() => {
    const section = initialSection();
    if (section)
      document.getElementById(section)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div ref={page}>
      <Header />
      <main>
        <Hero />
        <About />
        <Stack />
        <Projects />
        <GitHubActivity />
        <Terminal />
        <Contact />
      </main>
      <FloatingContact />
      <CursorRing />
      {project && (
        <ProjectModal
          key={project.slug}
          project={project}
          onClose={() => navigate("/projects")}
        />
      )}
    </div>
  );
};

export default Home;
