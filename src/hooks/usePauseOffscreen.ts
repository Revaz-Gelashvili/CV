import { useEffect, useRef } from "react";

/**
 * Marks the element with data-offscreen while it is outside the viewport,
 * so CSS can pause its looping animations. No React re-renders involved.
 */
export function usePauseOffscreen<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) delete node.dataset.offscreen;
      else node.dataset.offscreen = "true";
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return ref;
}
