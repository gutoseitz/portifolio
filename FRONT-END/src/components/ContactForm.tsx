import { useState } from "react";
import {
  openMessage,
  validateMessage,
  type Channel,
  type Message,
  type MessageErrors,
} from "../utils/message";

const fieldClass =
  "border-line bg-night mt-2 w-full rounded-lg border px-4 py-3 aria-invalid:border-red-500";

const ContactForm = () => {
  const [message, setMessage] = useState<Message>({ name: "", text: "" });
  const [errors, setErrors] = useState<MessageErrors>({});
  const [feedback, setFeedback] = useState("");

  function change(field: keyof Message, value: string) {
    setMessage({ ...message, [field]: value });
    setErrors({ ...errors, [field]: undefined });
    setFeedback("");
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const button = event.nativeEvent.submitter as HTMLButtonElement | null;
    const channel = (button?.value ?? "whatsapp") as Channel;
    const found = validateMessage(message);
    setErrors(found);
    if (found.name || found.text) {
      setFeedback("");
      document.getElementById(found.name ? "name" : "message")?.focus();
      return;
    }
    openMessage(message, channel);
    setFeedback(
      channel === "whatsapp"
        ? "Abrimos o WhatsApp com a sua mensagem pronta. Falta só enviar por lá."
        : "Abrimos o seu e-mail com a mensagem pronta. Falta só enviar por lá.",
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="border-line bg-panel rounded-2xl border p-6 md:p-8"
    >
      <label htmlFor="name" className="font-bold">
        Seu nome
      </label>
      <input
        id="name"
        autoComplete="name"
        maxLength={80}
        value={message.name}
        onChange={(event) => change("name", event.target.value)}
        aria-invalid={Boolean(errors.name)}
        aria-describedby="name-error"
        className={fieldClass}
      />
      <p id="name-error" className="min-h-6 text-sm text-(--color-error)">
        {errors.name}
      </p>
      <label htmlFor="message" className="mt-3 block font-bold">
        Mensagem
      </label>
      <textarea
        id="message"
        rows={5}
        maxLength={1000}
        value={message.text}
        onChange={(event) => change("text", event.target.value)}
        aria-invalid={Boolean(errors.text)}
        aria-describedby="message-error"
        className={fieldClass}
      />
      <p id="message-error" className="min-h-6 text-sm text-(--color-error)">
        {errors.text}
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        <button
          value="whatsapp"
          className="bg-brand cursor-pointer rounded-lg px-6 py-3 font-bold text-white hover:bg-blue-700"
        >
          Continuar no WhatsApp
        </button>
        <button
          value="email"
          className="border-line hover:border-accent cursor-pointer rounded-lg border px-6 py-3 font-bold"
        >
          Continuar no e-mail
        </button>
      </div>
      <p aria-live="polite" className="text-muted mt-4 min-h-6">
        {feedback}
      </p>
    </form>
  );
};

export default ContactForm;
