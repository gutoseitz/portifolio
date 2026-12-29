import { useEffect, useState } from "react";
import Section from "../components/Section";
import { github } from "../data/contacts";
import { loadCommits, timeAgo, type Commit } from "../utils/github";

const GitHubActivity = () => {
  const [commits, setCommits] = useState<Commit[]>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    loadCommits()
      .then((result) => current && setCommits(result))
      .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, []);

  return (
    <Section id="github" title="O que mudei por último">
      <div data-reveal>
        {/* A altura fica reservada para a página não pular quando os dados chegam. */}
        <ul className="border-line min-h-85 border-t">
          {commits?.map((commit) => (
            <li key={commit.id} className="border-line border-b">
              <a
                href={commit.url}
                target="_blank"
                rel="noreferrer"
                className="group grid gap-x-6 gap-y-1 py-5 md:grid-cols-[10rem_1fr_auto]"
              >
                <span className="text-accent font-mono text-sm md:leading-6">
                  {commit.repository}
                </span>
                <span className="font-semibold underline-offset-4 group-hover:underline">
                  {commit.message}
                </span>
                <time
                  dateTime={commit.date}
                  className="text-muted text-sm md:leading-6"
                >
                  {timeAgo(commit.date)}
                </time>
              </a>
            </li>
          ))}
          {!commits && (
            <li className="text-muted py-5">
              {failed
                ? "O GitHub não respondeu agora. Veja tudo direto no meu perfil."
                : "Buscando no GitHub..."}
            </li>
          )}
        </ul>
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent mt-6 inline-block py-2 underline underline-offset-4"
        >
          Ver meu perfil no GitHub
        </a>
      </div>
    </Section>
  );
};

export default GitHubActivity;
