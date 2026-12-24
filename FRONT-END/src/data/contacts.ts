import type { Contact } from "../types";

export const email = "gutoseitzpr@gmail.com";
export const whatsapp = "5567984649032";
export const github = "https://github.com/gutoseitz";
export const linkedin =
  "https://www.linkedin.com/in/jo%C3%A3o-augusto-seitz-ba3116183/";

export const contacts: Contact[] = [
  { label: "GitHub", text: "github.com/gutoseitz", url: github },
  { label: "LinkedIn", text: "João Augusto Seitz", url: linkedin },
  { label: "E-mail", text: email, url: `mailto:${email}` },
  {
    label: "WhatsApp",
    text: "(67) 98464-9032",
    url: `https://wa.me/${whatsapp}`,
  },
];
