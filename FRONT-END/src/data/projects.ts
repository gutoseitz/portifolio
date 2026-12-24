import conradWorld from "../assets/conradworld.webp";
import santaCifra from "../assets/santa-cifra.webp";
import seuDinheiro from "../assets/seu-dinheiro.webp";
import webDelivery from "../assets/web-delivery.webp";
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
    slug: "seu-dinheiro",
    name: "SeuDinheiro",
    summary:
      "Controle financeiro para casa e pequenas empresas, com contas compartilhadas e um assistente que lê comprovantes.",
    problem:
      "Saber quanto sobra de verdade no mês. O SeuDinheiro junta o que entrou, o que saiu e o que falta pagar, em um espaço que a família ou a equipe usa ao mesmo tempo.",
    features: [
      "Valor livre até o fim do mês, já descontadas as contas em aberto",
      "Contas a pagar que se repetem e viram saída quando são pagas",
      "Espaços separados para casa e empresa, com convite por link",
      "Lançamentos em tempo real para todos do mesmo espaço",
      "Assistente com IA que lê comprovantes e só grava depois da confirmação",
      "Testes automáticos da API, incluindo a privacidade entre espaços",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "API da Claude",
    ],
    categories: ["Full Stack", "Backend", "Aplicações Web", "Sistemas e APIs"],
    image: { src: seuDinheiro, width: 1600, height: 1000, fit: "cover" },
    note: "A imagem usa dados fictícios.",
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
    slug: "web-delivery",
    name: "Web Delivery",
    summary:
      "Sistema de pedidos online com loja para o cliente, painel para o dono, API própria e banco de dados.",
    problem:
      "Dar a qualquer estabelecimento um canal próprio de pedidos. O exemplo é uma hamburgueria, mas nome, textos, frete e cardápio mudam para outros negócios.",
    features: [
      "Hambúrguer personalizável, com desenho que muda a cada ingrediente",
      "Pedidos em tempo real entre o cliente e o painel do dono",
      "Cupons com pedido mínimo, validade e regra de primeiro pedido",
      "Painel com os pedidos por etapa, do recebimento à entrega",
      "Preços, frete e cupons conferidos no servidor",
      "Testes automáticos da API em um PostgreSQL de verdade",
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
    image: { src: webDelivery, width: 1600, height: 1000, fit: "cover" },
    website: "https://gutoseitz.github.io/web-delivery/",
    fullVersion: "https://web-delivery-mygi.onrender.com/",
    repository: "https://github.com/gutoseitz/web-delivery",
    note: "O primeiro botão abre uma demonstração que grava só no seu navegador, com o painel do dono liberado em Área da loja, no rodapé. A versão com servidor pode levar cerca de um minuto para abrir, porque o servidor gratuito desliga quando fica sem uso.",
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
