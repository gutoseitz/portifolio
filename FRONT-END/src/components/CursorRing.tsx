import gsap from "gsap";
import { useEffect, useRef } from "react";
import { hasMouse, prefersReducedMotion } from "../utils/media";

// Um anel que acompanha o cursor normal e cresce sobre o que é clicável.
const CursorRing = () => {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasMouse() || prefersReducedMotion()) return;
    gsap.set(ring.current, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(ring.current, "x", { duration: 0.35 });
    const y = gsap.quickTo(ring.current, "y", { duration: 0.35 });

    function follow(event: PointerEvent) {
      x(event.clientX);
      y(event.clientY);
      const clickable = (event.target as Element).closest("a, button");
      gsap.to(ring.current, {
        opacity: 0.8,
        scale: clickable ? 1.7 : 1,
        duration: 0.25,
        overwrite: "auto",
      });
    }

    function hide() {
      gsap.to(ring.current, { opacity: 0, duration: 0.2 });
    }

    window.addEventListener("pointermove", follow);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="border-accent pointer-events-none fixed top-0 left-0 z-30 size-8 rounded-full border opacity-0"
    />
  );
};

export default CursorRing;
