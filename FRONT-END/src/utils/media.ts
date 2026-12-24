export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasMouse = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;
