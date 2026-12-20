import { useEffect, useRef } from "react";
import { usePerformance } from "@/perf/context";

interface Options {
  /** Viewport fraction (from the top) where progress is 0 for the element's top edge. */
  start?: number;
  /** Viewport fraction where progress reaches 1. */
  end?: number;
  /** CSS custom property to write. */
  property?: string;
}

/**
 * Writes the element's scroll progress (0 → 1) into a CSS custom property,
 * straight to the DOM in a rAF, so scroll-linked effects never re-render React.
 * On the low tier (weak devices, reduced motion) the value is pinned to 1.
 */
export function useScrollProgress<T extends HTMLElement = HTMLDivElement>({
  start = 1,
  end = 0.35,
  property = "--p",
}: Options = {}) {
  const ref = useRef<T>(null);
  const { tier } = usePerformance();
  // Reduced motion already resolves to the low tier (lib/performance.ts).
  const enabled = tier !== "low";

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!enabled) {
      node.style.setProperty(property, "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = node.getBoundingClientRect().top;
      const p = (start * vh - top) / ((start - end) * vh);
      node.style.setProperty(property, Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled, start, end, property]);

  return ref;
}
