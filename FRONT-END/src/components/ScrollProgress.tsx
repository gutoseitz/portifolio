import { useEffect, useRef } from "react";

const ScrollProgress = () => {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function update() {
      const page = document.documentElement;
      const total = page.scrollHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(window.scrollY / total, 1) : 0;
      bar.current!.style.transform = `scaleX(${progress})`;
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={bar} aria-hidden="true" className="bg-accent h-0.5 origin-left" />
  );
};

export default ScrollProgress;
