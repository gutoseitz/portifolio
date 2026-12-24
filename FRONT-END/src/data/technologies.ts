import {
  siCss,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siPostgresql,
  siReact,
  siReactrouter,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVite,
} from "simple-icons";
import type { TechnologyGroup } from "../types";

// Para mostrar o nível, preencha "level" com um dos valores de Level, em types/index.ts.
export const technologyGroups: TechnologyGroup[] = [
  {
    name: "Frontend",
    technologies: [
      { name: "React", icon: siReact, usedIn: "no SantaCifra e neste site" },
      {
        name: "TypeScript",
        icon: siTypescript,
        usedIn: "no SantaCifra e neste site",
      },
      { name: "JavaScript", icon: siJavascript, usedIn: "no ConradWorld" },
      { name: "HTML5", icon: siHtml5, usedIn: "em todos os projetos" },
      { name: "CSS3", icon: siCss, usedIn: "em todos os projetos" },
      {
        name: "Tailwind CSS",
        icon: siTailwindcss,
        usedIn: "no SantaCifra e neste site",
      },
      {
        name: "React Router",
        icon: siReactrouter,
        usedIn: "no SantaCifra e neste site",
      },
      { name: "Three.js", icon: siThreedotjs, usedIn: "no ConradWorld" },
    ],
  },
  {
    name: "Backend e dados",
    technologies: [
      {
        name: "Node.js",
        icon: siNodedotjs,
        usedIn: "nas APIs do SantaCifra, do SeuDinheiro e do Web Delivery",
      },
      {
        name: "Express",
        icon: siExpress,
        usedIn: "nas APIs do SantaCifra, do SeuDinheiro e do Web Delivery",
      },
      {
        name: "PostgreSQL",
        icon: siPostgresql,
        usedIn: "nas APIs do SantaCifra, do SeuDinheiro e do Web Delivery",
      },
    ],
  },
  {
    name: "Ferramentas",
    technologies: [
      { name: "Git", icon: siGit, usedIn: "em todos os projetos" },
      { name: "GitHub", icon: siGithub, usedIn: "em todos os projetos" },
      { name: "Vite", icon: siVite, usedIn: "no SantaCifra e neste site" },
    ],
  },
];
