import { contacts } from "../data/contacts";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { technologyGroups } from "../data/technologies";
import type { TerminalLine } from "../types";

const commands: Record<string, () => TerminalLine[]> = {
  help: () => [
    { label: "about", text: "quem eu sou" },
    { label: "skills", text: "tecnologias que uso" },
    { label: "projects", text: "meus projetos" },
    { label: "contact", text: "como falar comigo" },
    { label: "clear", text: "limpa a tela" },
  ],
  about: () => [
    { label: "nome", text: profile.name },
    { label: "função", text: profile.role },
    { label: "cidade", text: profile.location },
    { label: "idiomas", text: profile.languages },
  ],
  skills: () =>
    technologyGroups.map((group) => ({
      label: group.name.toLowerCase(),
      text: group.technologies.map(({ name }) => name).join(", "),
    })),
  projects: () =>
    projects.map((project) => ({
      label: project.name,
      text: project.website ?? "em desenvolvimento",
      url: project.website,
    })),
  contact: () =>
    contacts.map(({ label, text, url }) => ({
      label: label.toLowerCase(),
      text,
      url,
    })),
};

export const commandNames = [...Object.keys(commands), "clear"];

export function runCommand(command: string): TerminalLine[] {
  if (Object.hasOwn(commands, command)) return commands[command]();
  return [{ text: `Comando não encontrado: ${command}. Digite help.` }];
}
