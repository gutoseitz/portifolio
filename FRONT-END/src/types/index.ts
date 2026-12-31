import type { SimpleIcon } from "simple-icons";

export type Category =
  "Frontend" | "Backend" | "Full Stack" | "Aplicações Web" | "Sistemas e APIs";

/** Uma parte do sistema, na ordem em que a ação passa por elas. */
export type ArchitectureStep = {
  name: string;
  technology: string;
  text: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  problem: string;
  features: string[];
  /** O que os testes automáticos conferem. O primeiro aparece no cartão. */
  tests?: string[];
  technologies: string[];
  categories: Category[];
  image: { src: string; width: number; height: number; fit: "cover" | "logo" };
  /** Gravação curta do projeto em uso, sem som. */
  video?: string;
  architecture: ArchitectureStep[];
  website?: string;
  /** Versão com servidor, quando o site principal é uma demonstração. */
  fullVersion?: string;
  repository?: string;
  note?: string;
};

export type Level =
  | "Aprendendo"
  | "Em desenvolvimento"
  | "Conhecimento prático"
  | "Experiência profissional";

export type Technology = {
  name: string;
  icon: SimpleIcon;
  /** O slug dos projetos que usam a tecnologia, ou "all" para todos. */
  usedIn: string[] | "all";
  /** Também usada neste portfólio. */
  usedHere?: boolean;
  level?: Level;
};

export type TechnologyGroup = {
  name: string;
  technologies: Technology[];
};

export type Contact = {
  label: string;
  text: string;
  url: string;
};

export type TerminalLine = {
  label?: string;
  text: string;
  url?: string;
};
