import { email, whatsapp } from "../data/contacts";

export type Message = { name: string; text: string };
export type Channel = "whatsapp" | "email";
export type MessageErrors = Partial<Record<keyof Message, string>>;

export function validateMessage({ name, text }: Message): MessageErrors {
  const errors: MessageErrors = {};
  if (name.trim().length < 2) errors.name = "Escreva seu nome.";
  if (text.trim().length < 10)
    errors.text = "Escreva uma mensagem com pelo menos 10 letras.";
  return errors;
}

// O site não tem servidor: a mensagem abre pronta no aplicativo de quem escreve.
// Para enviar direto no futuro, troque esta função por uma chamada à sua API.
export function openMessage({ name, text }: Message, channel: Channel) {
  const body = encodeURIComponent(
    `Olá, João! Meu nome é ${name.trim()}.\n\n${text.trim()}`,
  );
  if (channel === "whatsapp") {
    window.open(
      `https://wa.me/${whatsapp}?text=${body}`,
      "_blank",
      "noopener,noreferrer",
    );
    return;
  }
  const subject = encodeURIComponent(`Contato pelo portfólio: ${name.trim()}`);
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
}
