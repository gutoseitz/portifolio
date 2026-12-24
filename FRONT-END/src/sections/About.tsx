import portrait from "../assets/portrait.webp";
import { profile } from "../data/profile";

const About = () => {
  return (
    <section
      id="sobre"
      className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[minmax(0,29rem)_1fr] md:gap-16 md:py-24"
    >
      <div className="relative h-125 [perspective:1500px] md:h-160">
        <div className="glow absolute inset-0" />
        <div
          data-parallax="28"
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center [perspective:1500px]"
        >
          <div className="layers size-80">
            <div className="layer layer-bottom" />
            <div className="layer" />
            <div className="layer layer-active layer-top" />
          </div>
        </div>
        <img
          src={portrait}
          width={427}
          height={910}
          loading="lazy"
          alt={`${profile.name} de terno preto, segurando um certificado`}
          className="portrait absolute -bottom-[6%] left-1/2 h-[106%] w-auto max-w-none -translate-x-1/2"
        />
      </div>
      <div>
        <h2
          data-reveal
          className="text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl"
        >
          {profile.aboutTitle}
        </h2>
        {profile.about.map((paragraph) => (
          <p
            key={paragraph}
            data-reveal
            className="text-muted mt-5 max-w-xl leading-relaxed"
          >
            {paragraph}
          </p>
        ))}
        <p data-reveal className="text-accent mt-5 font-mono text-sm">
          {profile.location}
        </p>
      </div>
    </section>
  );
};

export default About;
