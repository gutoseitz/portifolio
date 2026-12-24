import casaDoHamburguer from "../assets/casa-do-hamburguer.png";
import conradWorld from "../assets/conradworld.webp";
import santaCifra from "../assets/santa-cifra.webp";
import type { Category, Project } from "../types";

export const projects: Project[] = [
  {
    slug: "santa-cifra",
    name: "SantaCifra",
    summary:
      "Cifras de músicas católicas, com API própria, contas de usuário e banco de dados.",
    problem:
      "Quem toca na missa precisa reunir cifras, leituras e cantos de vários lugares. O SantaCifra junta tudo pelo calendário litúrgico do Brasil.",
    features: [
      "Troca de tom e desenho dos acordes gerados a partir do texto da cifra",
      "Calendário litúrgico com as leituras e os cantos de cada dia",
      "Contas de usuário, listas de músicas e recuperação de senha por e-mail",
      "Envio de cifras com revisão antes de publicar",
      "Afinador de violão pelo microfone, sem enviar o som para fora do aparelho",
      "Testes automáticos na API, incluindo privacidade e limite de tentativas",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
    ],
    categories: ["Full Stack", "Backend", "Aplicações Web", "Sistemas e APIs"],
    image: { src: santaCifra, width: 1200, height: 750, fit: "cover" },
    website: "https://gutoseitz.github.io/santa-cifra/",
    repository: "https://github.com/gutoseitz/santa-cifra",
    note: "O primeiro acesso à conta pode levar cerca de 30 segundos, porque o servidor gratuito desliga quando fica sem uso.",
  },
  {
    slug: "conradworld",
    name: "ConradWorld",
    summary:
      "Jogo 3D de sobrevivência e construção que roda no navegador e pode ser instalado no celular.",
    problem:
      "Levar um jogo 3D completo para qualquer aparelho com navegador, sem loja de aplicativos e sem baixar um instalador.",
    features: [
      "Ilha com cidade, praia, moradores e bichos para explorar",
      "Modo sobrevivência com 11 missões, vida, fome, dia e noite",
      "Construção de casas prontas ou peça por peça",
      "7 monstrinhos originais para capturar",
      "Controles por teclado e mouse ou por toque",
      "Progresso salvo no próprio navegador",
    ],
    technologies: ["JavaScript", "Three.js", "PWA"],
    categories: ["Frontend", "Aplicações Web"],
    image: { src: conradWorld, width: 808, height: 505, fit: "cover" },
    website: "https://gutoseitz.github.io/conradworld/",
    repository: "https://github.com/gutoseitz/conradworld",
  },
  {
    slug: "casa-do-hamburguer",
    name: "Casa do Hamburguer",
    summary: "Front-end de uma hamburgueria, em desenvolvimento.",
    problem:
      "Dar a uma hamburgueria uma entrada própria na internet, começando pelo acesso dos clientes.",
    features: [
      "Página de login",
      "Página de cadastro",
      "Navegação entre páginas sem recarregar",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    categories: ["Frontend"],
    image: { src: casaDoHamburguer, width: 100, height: 100, fit: "logo" },
  },
];

const order: Category[] = [
  "Full Stack",
  "Frontend",
  "Backend",
  "Aplicações Web",
  "Sistemas e APIs",
];

// Só aparecem os filtros que têm pelo menos um projeto.
export const categories = order.filter((category) =>
  projects.some((project) => project.categories.includes(category)),
);
