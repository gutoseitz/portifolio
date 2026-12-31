import conradWorld from "../assets/conradworld.webp";
import seuDinheiro from "../assets/seu-dinheiro.webp";
import tomDaMissa from "../assets/tom-da-missa.webp";
import webDelivery from "../assets/web-delivery.webp";
import conradWorldVideo from "../assets/videos/conradworld.mp4";
import tomDaMissaVideo from "../assets/videos/tom-da-missa.mp4";
import webDeliveryVideo from "../assets/videos/web-delivery.mp4";
import type { Category, Project } from "../types";

export const projects: Project[] = [
  {
    slug: "tom-da-missa",
    name: "Tom da Missa",
    summary:
      "Cifras de músicas católicas para cada dia do calendário litúrgico, com API própria, contas de usuário e banco de dados.",
    problem:
      "Quem toca na missa precisa reunir cifras, leituras e cantos de vários lugares. O Tom da Missa junta tudo pelo calendário litúrgico do Brasil.",
    features: [
      "Troca de tom e desenho dos acordes gerados a partir do texto da cifra",
      "Calendário litúrgico com as leituras e sugestões de cantos para cada momento da missa",
      "Salmo do dia com cifra própria",
      "Busca por música, autor ou trecho da letra",
      "Listas de músicas que os amigos abrem por um link de convite",
      "Envio de cifras com revisão antes de publicar",
      "Afinador de violão pelo microfone, sem enviar o som para fora do aparelho",
    ],
    tests: [
      "Cada pessoa só vê e muda as próprias cifras",
      "Senhas e tokens nunca ficam guardados em texto puro",
      "O link para trocar a senha vence e só funciona uma vez",
      "Tentativas repetidas são bloqueadas",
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
    image: { src: tomDaMissa, width: 1600, height: 1000, fit: "cover" },
    video: tomDaMissaVideo,
    architecture: [
      {
        name: "Tela",
        technology: "React, na Cloudflare",
        text: "Pede a cifra da música e troca o tom no próprio navegador.",
      },
      {
        name: "API",
        technology: "Express, no Render",
        text: "Confere a sessão, os dados enviados e o limite de tentativas.",
      },
      {
        name: "Banco",
        technology: "PostgreSQL, no Neon",
        text: "Guarda contas, listas e cifras, e devolve só o que a pessoa pode ver.",
      },
    ],
    website: "https://santacifra.pages.dev/",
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
    ],
    tests: [
      "Ninguém vê nem muda o espaço dos outros",
      "A IA não grava nada sem a pessoa confirmar",
      "O mesmo comprovante de Pix não entra duas vezes",
      "Trocar a senha desconecta os outros aparelhos",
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
    architecture: [
      {
        name: "Tela",
        technology: "React",
        text: "Envia o comprovante ou uma frase como “gastei 45 no mercado”.",
      },
      {
        name: "API",
        technology: "Express",
        text: "Confere a quem pertence o espaço e controla o limite diário de uso.",
      },
      {
        name: "Assistente",
        technology: "API da Claude",
        text: "Lê o comprovante e sugere o lançamento, sem gravar nada.",
      },
      {
        name: "Banco",
        technology: "PostgreSQL",
        text: "Só recebe o lançamento depois que a pessoa confirma.",
      },
    ],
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
      "Gráficos com texturas, reflexos, grama 3D e água, em três níveis para rodar também no celular",
      "Ilha com cidade, praia, lagos, vulcão, moradores e bichos para explorar",
      "Modo sobrevivência com 12 missões, dia e noite e um chefe final",
      "20 monstrinhos originais para capturar, treinar e usar nas lutas",
      "Quatro personagens, equipamentos, mercado e construção de casas",
      "Controles por teclado e mouse ou por toque",
      "Progresso salvo no próprio navegador",
    ],
    technologies: ["JavaScript", "Three.js", "PWA"],
    categories: ["Frontend", "Aplicações Web"],
    image: { src: conradWorld, width: 1600, height: 1000, fit: "cover" },
    video: conradWorldVideo,
    architecture: [
      {
        name: "Controles",
        technology: "Teclado, mouse ou toque",
        text: "Transformam cada comando em movimento do personagem.",
      },
      {
        name: "Regras do jogo",
        technology: "JavaScript",
        text: "Calculam missões, lutas, vida, fome, construções e bichos.",
      },
      {
        name: "Mundo 3D",
        technology: "Three.js",
        text: "Desenha a ilha, a grama, a água, os reflexos e as sombras a cada quadro.",
      },
      {
        name: "Progresso",
        technology: "Navegador",
        text: "Fica salvo no aparelho, sem precisar de conta.",
      },
    ],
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
    ],
    tests: [
      "O servidor recusa pedido com o total adulterado",
      "Um cliente não vê nem cancela o pedido de outro",
      "O cupom de primeiro pedido vale uma vez, mesmo com envios simultâneos",
      "Só o dono entra no painel",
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
    video: webDeliveryVideo,
    architecture: [
      {
        name: "Loja",
        technology: "React",
        text: "O cliente monta o pedido, vê o total e envia.",
      },
      {
        name: "API",
        technology: "Express",
        text: "Recalcula preço, frete e cupom, sem confiar nos valores da tela.",
      },
      {
        name: "Banco",
        technology: "PostgreSQL",
        text: "Grava o pedido e a etapa em que ele está.",
      },
      {
        name: "Painel do dono",
        technology: "Server-Sent Events",
        text: "Recebe o aviso e mostra o pedido novo na hora.",
      },
    ],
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
