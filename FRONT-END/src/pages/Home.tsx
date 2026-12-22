import { Link } from "react-router";
import CodePanel from "../components/CodePanel";
import Header from "../components/Header";
import { profile } from "../data/profile";

const Home = () => {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-6 pb-20">
        <section className="grid items-center gap-12 py-12 md:grid-cols-[1fr_360px] md:py-20">
          <div>
            <h1 className="text-5xl leading-none font-extrabold tracking-tight md:text-7xl">
              {profile.name}
            </h1>
            <p className="text-muted mt-6 text-xl md:text-2xl">
              {profile.headline}
            </p>
            <p className="text-accent mt-4 font-mono text-sm">
              {profile.location}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="bg-accent text-night rounded-md px-6 py-3 font-bold hover:bg-white"
              >
                Ver projetos
              </Link>
              <Link
                to="/contact"
                className="border-line bg-panel hover:border-accent rounded-md border px-6 py-3 font-bold"
              >
                Entrar em contato
              </Link>
            </div>
          </div>
          <img
            src={profile.photo}
            alt={`${profile.name} segurando um certificado`}
            className="border-line aspect-4/5 w-full max-w-sm rounded-lg border object-cover"
          />
        </section>

        <section className="border-line grid gap-10 border-t pt-12 md:grid-cols-2">
          <div>
            <h2 className="text-accent font-mono">Sobre mim</h2>
            <p className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-balance md:text-4xl">
              {profile.aboutTitle}
            </p>
            {profile.about.map((paragraph) => (
              <p key={paragraph} className="text-muted mt-5 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          <CodePanel />
        </section>
      </main>
    </>
  );
};

export default Home;
