import ContactForm from "../components/ContactForm";
import Section from "../components/Section";
import { contacts } from "../data/contacts";

const Contact = () => {
  return (
    <Section id="contato" title="Vamos construir algo juntos?">
      <div className="grid gap-10 md:grid-cols-2">
        <ul data-reveal>
          {contacts.map((contact) => (
            <li key={contact.label} className="border-line border-b">
              <a
                href={contact.url}
                target={contact.url.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="hover:text-accent flex flex-wrap justify-between gap-x-4 gap-y-1 py-5"
              >
                <span className="text-lg font-bold">{contact.label}</span>
                <span className="font-mono">{contact.text}</span>
              </a>
            </li>
          ))}
        </ul>
        <div data-reveal>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
};

export default Contact;
