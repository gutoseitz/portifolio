import Section from "../components/Section";
import TechnologyCard from "../components/TechnologyCard";
import { technologyGroups } from "../data/technologies";

const Stack = () => {
  return (
    <Section id="stack" title="As ferramentas por trás dos projetos">
      <div className="space-y-10">
        {technologyGroups.map((group) => (
          <div key={group.name} data-reveal>
            <h3 className="mb-4 text-xl font-bold">{group.name}</h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.technologies.map((technology) => (
                <TechnologyCard key={technology.name} technology={technology} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Stack;
