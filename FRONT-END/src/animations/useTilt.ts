import gsap from "gsap";
import { useEffect, type RefObject } from "react";
import { hasMouse, prefersReducedMotion } from "../utils/media";

export function useTilt(card: RefObject<HTMLElement | null>, degrees = 6) {
  useEffect(() => {
    const element = card.current;
    if (!element || !hasMouse() || prefersReducedMotion()) return;

    function tilt(event: PointerEvent) {
      const area = element!.getBoundingClientRect();
      gsap.to(element, {
        rotateY: ((event.clientX - area.left) / area.width - 0.5) * degrees,
        rotateX: (0.5 - (event.clientY - area.top) / area.height) * degrees,
        transformPerspective: 1100,
        duration: 0.4,
      });
    }

    function reset() {
      gsap.to(element, { rotateX: 0, rotateY: 0, duration: 0.6 });
    }

    element.addEventListener("pointermove", tilt);
    element.addEventListener("pointerleave", reset);
    return () => {
      element.removeEventListener("pointermove", tilt);
      element.removeEventListener("pointerleave", reset);
      gsap.killTweensOf(element);
    };
  }, [card, degrees]);
}
