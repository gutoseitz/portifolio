import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects";
import { hasMouse, prefersReducedMotion } from "../utils/media";

const TOP = 152;
const MIDDLE = 2;
const BOTTOM = -148;

const steps = [
  { layer: "interface", z: TOP, text: "Interface: o clique vira requisição" },
  { layer: "api", z: MIDDLE, text: "API: valida e processa" },
  { layer: "data", z: BOTTOM, text: "Dados: consulta os projetos" },
  { layer: "api", z: MIDDLE, text: "API: monta a resposta" },
  {
    layer: "interface",
    z: TOP,
    text: `Pronto: ${projects.length} projetos na tela`,
  },
];

const RequestScene = () => {
  const scene = useRef<HTMLDivElement>(null);
  const packet = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline>(null);
  const [step, setStep] = useState(-1);
  const [announce, setAnnounce] = useState(false);
  const active = steps[step];

  function send() {
    if (timeline.current?.isActive()) return;
    const calm = prefersReducedMotion();
    const animation = gsap.timeline();
    animation.set(packet.current, { z: TOP, opacity: calm ? 0 : 1 });
    steps.forEach(({ z }, index) => {
      animation
        .call(() => setStep(index))
        .to(packet.current, { z, duration: 0.8, ease: "power2.inOut" });
    });
    animation.to(packet.current, { opacity: 0, duration: 0.4 });
    timeline.current = animation;
  }

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const start = gsap.delayedCall(1.2, send);
    return () => {
      start.kill();
      timeline.current?.kill();
      timeline.current = null;
    };
  }, []);

  useEffect(() => {
    if (!hasMouse() || prefersReducedMotion()) return;

    function follow(event: PointerEvent) {
      gsap.to(scene.current, {
        "--tilt-x": `${58 - (event.clientY / window.innerHeight - 0.5) * 12}deg`,
        "--tilt-z": `${-42 + (event.clientX / window.innerWidth - 0.5) * 18}deg`,
        duration: 0.7,
        overwrite: "auto",
      });
    }

    window.addEventListener("pointermove", follow);
    return () => window.removeEventListener("pointermove", follow);
  }, []);

  const layerClass = (layer: string) =>
    `layer p-4 ${active?.layer === layer ? "layer-active" : ""}`;

  return (
    <div className="flex flex-col items-center">
      <div className="relative grid h-105 w-full place-items-center [perspective:1500px] md:h-130">
        <div className="glow absolute inset-0" />
        <div ref={scene} className="layers size-75" aria-hidden="true">
          <div className={`${layerClass("data")} layer-bottom`}>
            <p className="text-xl font-bold">Dados</p>
            <p className="text-muted font-mono text-xs">PostgreSQL</p>
            <div className="mt-4 grid gap-2">
              {[1, 2, 3, 4].map((row) => (
                <div key={row} className="flex h-6 gap-1">
                  <div className="bg-brand/55 w-1/4 rounded" />
                  <div className="bg-muted/20 flex-1 rounded" />
                </div>
              ))}
            </div>
          </div>
          <div className={layerClass("api")}>
            <p className="text-xl font-bold">API</p>
            <p className="text-muted font-mono text-xs">Node.js, Express</p>
            <pre className="text-muted mt-4 font-mono text-xs leading-6">
              <span className="text-accent">app.get</span>
              {'("/projects",\n  (request, response) => {\n    response.'}
              <span className="text-accent">json</span>
              {"(projects);\n  });"}
            </pre>
          </div>
          <div className={`${layerClass("interface")} layer-top`}>
            <p className="text-xl font-bold">Interface</p>
            <p className="text-muted font-mono text-xs">React, TypeScript</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="bg-brand/45 col-span-2 h-20 rounded-lg" />
              <div className="bg-muted/20 h-15 rounded-lg" />
              <div className="bg-muted/20 h-15 rounded-lg" />
            </div>
          </div>
          <div ref={packet} className="packet" />
        </div>
      </div>
      <button
        type="button"
        onClick={() => {
          setAnnounce(true);
          send();
        }}
        className="border-line bg-panel hover:border-accent cursor-pointer rounded-lg border px-5 py-2.5 font-mono text-sm font-semibold"
      >
        GET /projects
      </button>
      <p
        aria-live={announce ? "polite" : "off"}
        className="text-muted mt-3 text-center font-mono text-sm"
      >
        {active?.text ?? "Clique e siga a requisição pelas camadas"}
      </p>
    </div>
  );
};

export default RequestScene;
