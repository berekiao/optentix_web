"use client";

import { useSyncExternalStore } from "react";
import { prefersReducedMotion } from "./gsap";

export type Theme = "dark" | "light";

const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function useTheme() {
  return useSyncExternalStore<Theme>(subscribe, read, () => "dark");
}

/** Change de thème ; le nouveau s'ouvre en cercle depuis le point donné, comme un diaphragme. */
export function switchTheme(x: number, y: number) {
  const root = document.documentElement;
  const next: Theme = read() === "light" ? "dark" : "light";
  const apply = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Stockage bloqué (navigation privée) : le choix vaut pour cette page seulement.
    }
  };

  if (!document.startViewTransition || prefersReducedMotion()) return apply();

  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document
    .startViewTransition(apply)
    .ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(0.65, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
}
