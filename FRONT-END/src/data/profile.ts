export type Project = {
  name: string;
  description: string;
  technologies: string[];
  website?: string;
  repository?: string;
  image?: string;
};

export const profile = {
  name: "João Augusto Seitz",
  headline: "Desenvolvo aplicações web com React, TypeScript e Node.js.",
  location: "Dourados - MS",
  photo: `${import.meta.env.BASE_URL}profile.webp`,
  aboutTitle: "Da ideia ao código, da interface ao servidor.",
  about: [
    "Sou desenvolvedor web e transformo ideias em aplicações rápidas, claras e fáceis de usar. Trabalho com React e TypeScript na interface e com Node.js no servidor, sempre com código organizado e pronto para crescer.",
    "Também tenho inglês intermediário, o que me permite ir direto à documentação original e colaborar com pessoas de outros países.",
  ],
  languages: ["Português", "Inglês intermediário"],
};

export const technologies = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Tailwind CSS",
  "Vite",
  "React Router",
];

export const projects: Project[] = [
  {
    name: "ConradWorld",
    description:
      "Jogo 3D de sobrevivência e construção que roda no navegador e pode ser instalado no celular. Tem missões, casas para montar, criaturas para capturar e uma ilha inteira para explorar.",
    technologies: ["JavaScript", "Three.js", "PWA"],
    website: "https://gutoseitz.github.io/conradworld/",
    repository: "https://github.com/gutoseitz/conradworld",
    image: `${import.meta.env.BASE_URL}conradworld.jpg`,
  },
  {
    name: "SantaCifra",
    description:
      "Site de cifras de músicas católicas, com troca de tom, desenho dos acordes, rolagem automática e calendário da liturgia diária do Brasil.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "React Router"],
    website: "https://gutoseitz.github.io/santa-cifra/",
    repository: "https://github.com/gutoseitz/santa-cifra",
    image: `${import.meta.env.BASE_URL}santa-cifra.svg`,
  },
  {
    name: "Casa do Hamburguer",
    description:
      "Front-end de uma hamburgueria, com páginas de login e cadastro. Em desenvolvimento.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    image: `${import.meta.env.BASE_URL}casa-do-hamburguer.png`,
  },
];

export const contacts = [
  {
    label: "E-mail",
    text: "gutoseitzpr@gmail.com",
    url: "mailto:gutoseitzpr@gmail.com",
  },
  {
    label: "WhatsApp",
    text: "(67) 98464-9032",
    url: "https://wa.me/5567984649032",
  },
  {
    label: "LinkedIn",
    text: "João Augusto Seitz",
    url: "https://www.linkedin.com/in/jo%C3%A3o-augusto-seitz-ba3116183/",
  },
  {
    label: "GitHub",
    text: "github.com/gutoseitz",
    url: "https://github.com/gutoseitz",
  },
];
