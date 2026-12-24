import RequestScene from "../components/RequestScene";
import TypedText from "../components/TypedText";
import { github, linkedin } from "../data/contacts";
import { profile } from "../data/profile";

const Hero = () => {
  const [lastName, ...firstNames] = profile.name.split(" ").reverse();

  return (
    <section
      id="inicio"
      className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 md:min-h-[calc(100dvh-4.2rem)] md:grid-cols-[1.05fr_1fr]"
    >
      <div>
        <h1
          data-intro
          className="text-5xl leading-none font-extrabold tracking-tight md:text-6xl lg:text-[5.2rem]"
        >
          {firstNames.reverse().join(" ")} <br />
          {lastName}
        </h1>
        <p data-intro className="mt-5 text-xl font-semibold md:text-2xl">
          {profile.role}
        </p>
        <div data-intro className="mt-1">
          <TypedText words={profile.specialties} />
        </div>
        <p data-intro className="text-muted mt-5 max-w-lg leading-relaxed">
          {profile.headline}
        </p>
        <div data-intro className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projetos"
            className="bg-brand rounded-lg px-6 py-3.5 font-bold text-white hover:bg-blue-700"
          >
            Explorar projetos
          </a>
          <a
            href="#contato"
            className="border-line bg-panel hover:border-accent rounded-lg border px-6 py-3.5 font-bold"
          >
            Entre em contato
          </a>
        </div>
        <div data-intro className="mt-6 flex gap-6">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent py-2 underline underline-offset-4"
          >
            GitHub
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent py-2 underline underline-offset-4"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <div data-intro>
        <RequestScene />
      </div>
    </section>
  );
};

export default Hero;
