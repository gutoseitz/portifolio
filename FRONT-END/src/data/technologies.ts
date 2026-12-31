import {
  siClaude,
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

const fullStack = ["tom-da-missa", "seu-dinheiro", "web-delivery"];

// Para mostrar o nível, preencha "level" com um dos valores de Level, em types/index.ts.
export const technologyGroups: TechnologyGroup[] = [
  {
    name: "Frontend",
    technologies: [
      { name: "React", icon: siReact, usedIn: fullStack, usedHere: true },
      {
        name: "TypeScript",
        icon: siTypescript,
        usedIn: fullStack,
        usedHere: true,
      },
      { name: "JavaScript", icon: siJavascript, usedIn: ["conradworld"] },
      { name: "HTML5", icon: siHtml5, usedIn: "all", usedHere: true },
      { name: "CSS3", icon: siCss, usedIn: "all", usedHere: true },
      {
        name: "Tailwind CSS",
        icon: siTailwindcss,
        usedIn: fullStack,
        usedHere: true,
      },
      {
        name: "React Router",
        icon: siReactrouter,
        usedIn: fullStack,
        usedHere: true,
      },
      { name: "Three.js", icon: siThreedotjs, usedIn: ["conradworld"] },
    ],
  },
  {
    name: "Backend, dados e IA",
    technologies: [
      { name: "Node.js", icon: siNodedotjs, usedIn: fullStack },
      { name: "Express", icon: siExpress, usedIn: fullStack },
      { name: "PostgreSQL", icon: siPostgresql, usedIn: fullStack },
      { name: "API da Claude", icon: siClaude, usedIn: ["seu-dinheiro"] },
    ],
  },
  {
    name: "Ferramentas",
    technologies: [
      { name: "Git", icon: siGit, usedIn: "all", usedHere: true },
      { name: "GitHub", icon: siGithub, usedIn: "all", usedHere: true },
      { name: "Vite", icon: siVite, usedIn: fullStack, usedHere: true },
    ],
  },
];
