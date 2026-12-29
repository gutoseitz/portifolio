import { contacts, whatsapp } from "../data/contacts";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { technologyGroups } from "../data/technologies";
import type { TerminalLine } from "../types";
import { currentTheme, setTheme } from "./theme";

type Navigate = (path: string) => void;
type Command = (argument: string, navigate?: Navigate) => TerminalLine[];

const slugs = projects.map(({ slug }) => slug);

const commands: Record<string, Command> = {
  help: () => [
    { label: "about", text: "quem eu sou" },
    { label: "skills", text: "tecnologias que uso" },
    { label: "projects", text: "meus projetos" },
    { label: "open <projeto>", text: "abre um projeto" },
    { label: "theme", text: "troca entre claro e escuro" },
    { label: "contact", text: "como falar comigo" },
    { label: "clear", text: "limpa a tela" },
    { text: "Alguns comandos não estão nesta lista." },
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
      label: project.slug,
      text: project.website ?? "em desenvolvimento",
      url: project.website,
    })),
  open: (slug, navigate) => {
    const project = projects.find((item) => item.slug === slug);
    if (!project)
      return [
        { text: slug ? `Não achei o projeto ${slug}.` : "Diga qual projeto." },
        { label: "opções", text: slugs.join(", ") },
      ];
    navigate?.(`/projects/${project.slug}`);
    return [{ text: `Abrindo ${project.name}...` }];
  },
  theme: (name) => {
    if (name && name !== "light" && name !== "dark")
      return [{ text: "Use theme light ou theme dark." }];
    const next =
      name === "light" || name === "dark"
        ? name
        : currentTheme() === "dark"
          ? "light"
          : "dark";
    setTheme(next);
    return [{ text: next === "light" ? "Tema claro." : "Tema escuro." }];
  },
  contact: () =>
    contacts.map(({ label, text, url }) => ({
      label: label.toLowerCase(),
      text,
      url,
    })),
};

// Fora do help de propósito: são para quem gosta de testar.
const secrets: Record<string, TerminalLine[]> = {
  "sudo hire joao": [
    { text: "Permissão concedida." },
    {
      label: "próximo passo",
      text: "chamar no WhatsApp",
      url: `https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá, João! Achei o comando secreto do seu portfólio.")}`,
    },
  ],
  sudo: [{ text: "Quase. Tente sudo hire joao." }],
  coffee: [
    { text: "   ( (" },
    { text: "    ) )" },
    { text: "  ........" },
    { text: "  |      |]" },
    { text: "  \\      /" },
    { text: "   `----'  Café pronto. Agora sim, código." },
  ],
  ls: [{ text: [...slugs, "segredo.txt"].join("   ") }],
  "cat segredo.txt": [{ text: "Tente sudo hire joao ou coffee." }],
};

export const commandNames = [
  "help",
  "about",
  "skills",
  "projects",
  "theme",
  "contact",
  "clear",
];

const completions = [
  ...Object.keys(commands),
  "clear",
  ...slugs.map((slug) => `open ${slug}`),
  "theme light",
  "theme dark",
];

/** Completa até onde todas as opções possíveis são iguais. */
export function completeCommand(typed: string) {
  const start = typed.trimStart().toLowerCase();
  if (!start) return typed;
  const options = completions.filter((option) => option.startsWith(start));
  if (options.length === 0) return typed;
  let shared = options[0];
  for (const option of options)
    while (!option.startsWith(shared)) shared = shared.slice(0, -1);
  if (shared.length > start.length) return shared;
  return options.length > 1 && commands[start] ? `${start} ` : typed;
}

export function runCommand(text: string, navigate?: Navigate): TerminalLine[] {
  if (Object.hasOwn(secrets, text)) return secrets[text];
  const [name, ...rest] = text.split(/\s+/);
  if (Object.hasOwn(commands, name))
    return commands[name](rest.join(" "), navigate);
  return [{ text: `Comando não encontrado: ${text}. Digite help.` }];
}
