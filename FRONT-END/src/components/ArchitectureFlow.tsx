import { useEffect, useRef, useState } from "react";
import type { ArchitectureStep } from "../types";
import { prefersReducedMotion } from "../utils/media";

const STEP_TIME = 1300;

// Acende uma parte do sistema por vez, na ordem em que a ação passa por elas.
const ArchitectureFlow = ({ steps }: { steps: ArchitectureStep[] }) => {
  const [active, setActive] = useState(() =>
    prefersReducedMotion() ? steps.length : 0,
  );
  const [visible, setVisible] = useState(false);
  const list = useRef<HTMLOListElement>(null);
  const running = active < steps.length;

  // Espera a pessoa rolar até aqui para começar.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.4 },
    );
    observer.observe(list.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running || !visible) return;
    const timer = setTimeout(() => setActive(active + 1), STEP_TIME);
    return () => clearTimeout(timer);
  }, [active, running, visible]);

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-bold">Por dentro do sistema</h3>
        <button
          type="button"
          disabled={running}
          onClick={() => setActive(0)}
          className="border-line hover:border-accent cursor-pointer rounded-lg border px-4 py-2 font-mono text-sm disabled:cursor-default disabled:opacity-50"
        >
          Ver de novo
        </button>
      </div>
      <ol
        ref={list}
        className="flow mt-5"
        style={{ "--steps": steps.length } as React.CSSProperties}
      >
        {steps.map((step, index) => (
          <li
            key={step.name}
            className={`flow-step ${index === active ? "flow-active" : ""} ${index < active ? "flow-done" : ""}`}
          >
            <p className="font-bold">{step.name}</p>
            <p className="text-accent mt-1 font-mono text-xs">
              {step.technology}
            </p>
            <p className="text-muted mt-3 text-sm leading-relaxed">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default ArchitectureFlow;
