import type { SimpleIcon } from "simple-icons";

export type Category =
  "Frontend" | "Backend" | "Full Stack" | "Aplicações Web" | "Sistemas e APIs";

export type Project = {
  slug: string;
  name: string;
  summary: string;
  problem: string;
  features: string[];
  technologies: string[];
  categories: Category[];
  image: { src: string; width: number; height: number; fit: "cover" | "logo" };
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
  usedIn: string;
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
