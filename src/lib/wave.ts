import { flushSync } from "react-dom";

export interface WaveOrigin {
  x: number;
  y: number;
}

/** Centre of the element that triggered the change, or the viewport centre. */
export function originOf(el: Element | null | undefined): WaveOrigin {
  if (!el) return { x: window.innerWidth / 2, y: window.innerHeight / 3 };
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/**
 * Runs a DOM-changing update (language, theme) as a wave: the new page
 * spreads in a soft-edged circle from `origin` over the old one, using the
 * View Transitions API. Falls back to an instant update where it is missing,
 * on the low performance tier and with reduced motion.
 */
export function withWave(update: () => void, origin: WaveOrigin = originOf(null)): void {
  const root = document.documentElement;
  const canAnimate =
    typeof document.startViewTransition === "function" &&
    root.dataset.perf !== "low" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!canAnimate) {
    update();
    return;
  }

  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );
  root.style.setProperty("--wave-x", `${origin.x}px`);
  root.style.setProperty("--wave-y", `${origin.y}px`);
  root.style.setProperty("--wave-end", `${Math.ceil(radius + 160)}px`);
  root.classList.add("wave-active");

  const transition = document.startViewTransition(() => {
    flushSync(update);
  });
  void transition.finished.finally(() => root.classList.remove("wave-active"));
}
