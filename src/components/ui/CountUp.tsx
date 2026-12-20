import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { usePerformance } from "@/perf/context";

/** Number that counts up from 0 once it scrolls into view. */
export function CountUp({ value, duration = 1400 }: { value: number; duration?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const { tier } = usePerformance();
  const [shown, setShown] = useState(tier === "low" ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (tier === "low") {
      setShown(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setShown(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration, tier]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}
