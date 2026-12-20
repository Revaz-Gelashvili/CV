import type { PointerEvent } from "react";

/** Writes pointer position into CSS vars (--mx, --my) for the spotlight hover effect. */
export function trackSpotlight(e: PointerEvent<HTMLElement>) {
  // Pointer tracking is pointless where the effect is disabled (low tier, touch).
  if (e.pointerType !== "mouse" || document.documentElement.dataset.perf === "low") return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}
