import { useLayoutEffect, useRef, useState } from "react";
import { projects } from "../data/projects";
import { technologyGroups } from "../data/technologies";
import type { Technology } from "../types";

const HERE = "portifolio";
const nodes = [
  ...projects.map(({ slug, name }) => ({ id: slug, name })),
  { id: HERE, name: "Este portfólio" },
];
const technologies = technologyGroups.flatMap((group) => group.technologies);

const links = (technology: Technology, id: string) =>
  id === HERE
    ? Boolean(technology.usedHere)
    : technology.usedIn === "all" || technology.usedIn.includes(id);

type Line = { technology: string; node: string; path: string };

const StackMap = () => {
  const map = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [selected, setSelected] = useState("React");
  const [hovered, setHovered] = useState<string | null>(null);
  const active = hovered ?? selected;

  useLayoutEffect(() => {
    const element = map.current!;

    function measure() {
      const base = element.getBoundingClientRect();
      const box = (id: string) =>
        element
          .querySelector(`[data-node="${CSS.escape(id)}"]`)!
          .getBoundingClientRect();
      setLines(
        technologies.flatMap((technology) =>
          nodes
            .filter((node) => links(technology, node.id))
            .map((node) => {
              const from = box(technology.name);
              const to = box(node.id);
              const x1 = from.right - base.left;
              const y1 = from.top + from.height / 2 - base.top;
              const x2 = to.left - base.left;
              const y2 = to.top + to.height / 2 - base.top;
              const bend = (x2 - x1) / 2;
              return {
                technology: technology.name,
                node: node.id,
                path: `M${x1} ${y1} C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`,
              };
            }),
        ),
      );
    }

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const isLit = (id: string) =>
    id === active ||
    lines.some(
      ({ technology, node }) =>
        (technology === active && node === id) ||
        (node === active && technology === id),
    );

  const activeNode = nodes.find(({ id }) => id === active);
  const related = activeNode
    ? technologies.filter((item) => links(item, active)).map((t) => t.name)
    : nodes
        .filter(({ id }) =>
          links(
            technologies.find(({ name }) => name === active)!,
            id,
          ),
        )
        .map(({ id, name }) => (id === HERE ? "neste portfólio" : name));

  const button = (id: string) => ({
    type: "button" as const,
    "data-node": id,
    "aria-pressed": selected === id,
    onClick: () => setSelected(id),
    // No toque não existe "sair de cima": lá vale só o toque.
    onPointerEnter: (event: React.PointerEvent) =>
      event.pointerType === "mouse" && setHovered(id),
    onPointerLeave: () => setHovered(null),
  });

  return (
    <div data-reveal>
      <p className="text-muted mb-8 min-h-14 max-w-3xl" aria-live="polite">
        <strong className="text-accent">{activeNode?.name ?? active}</strong>
        {activeNode ? " usa " : " está em "}
        {new Intl.ListFormat("pt-BR").format(related)}.
      </p>
      <div
        ref={map}
        className="relative grid gap-8 lg:grid-cols-[1fr_15rem] lg:gap-32"
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block"
        >
          {lines
            .filter(
              ({ technology, node }) =>
                technology === active || node === active,
            )
            .map((line) => (
              <path
                key={`${line.technology}-${line.node}`}
                d={line.path}
                pathLength={1}
                className="stack-line"
              />
            ))}
        </svg>
        <div className="space-y-8 max-lg:order-last">
          {technologyGroups.map((group) => (
            <div key={group.name}>
              <h3 className="mb-3 text-xl font-bold">{group.name}</h3>
              <ul className="flex flex-wrap gap-3">
                {group.technologies.map(({ name, icon, level }) => (
                  <li key={name}>
                    <button
                      {...button(name)}
                      className={`stack-node flex items-center gap-3 px-4 py-3 ${isLit(name) ? "stack-lit" : ""}`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="size-5 shrink-0 fill-current"
                      >
                        <path d={icon.path} />
                      </svg>
                      <span className="font-semibold">{name}</span>
                      {level && (
                        <span className="text-muted text-sm">{level}</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="bg-night flex flex-wrap content-center gap-3 max-lg:sticky max-lg:top-16 max-lg:z-[5] max-lg:py-3 lg:flex-col lg:justify-center lg:gap-5 lg:bg-transparent">
          {nodes.map(({ id, name }) => (
            <li key={id}>
              <button
                {...button(id)}
                className={`stack-node w-full px-3 py-2 text-left text-sm font-bold lg:px-5 lg:py-4 lg:text-base ${isLit(id) ? "stack-lit" : ""}`}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default StackMap;
