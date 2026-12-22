import Header from "../components/Header";
import { contacts } from "../data/profile";

const Contact = () => {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
          Contato
        </h1>
        <p className="text-muted mt-4 text-lg">
          Quer conversar sobre um projeto? Você me encontra aqui:
        </p>
        <ul className="mt-10">
          {contacts.map((contact) => (
            <li key={contact.label} className="border-line border-t">
              <a
                href={contact.url}
                className="hover:text-accent flex flex-wrap justify-between gap-2 py-6 text-lg"
              >
                <span className="font-bold">{contact.label}</span>
                <span className="font-mono text-base">{contact.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
};

export default Contact;
