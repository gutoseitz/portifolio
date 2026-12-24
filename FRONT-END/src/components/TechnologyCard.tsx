import type { Technology } from "../types";

const TechnologyCard = ({ technology }: { technology: Technology }) => {
  return (
    <li className="group border-line bg-panel hover:border-accent flex items-center gap-4 rounded-xl border p-4 transition hover:-translate-y-1">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="group-hover:text-accent size-8 shrink-0 fill-current transition group-hover:scale-110"
      >
        <path d={technology.icon.path} />
      </svg>
      <div>
        <p className="font-bold">{technology.name}</p>
        <p className="text-muted text-sm">Usado {technology.usedIn}</p>
        {technology.level && (
          <p className="text-accent text-sm">{technology.level}</p>
        )}
      </div>
    </li>
  );
};

export default TechnologyCard;
