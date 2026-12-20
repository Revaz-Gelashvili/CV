import { useMemo, useRef } from "react";
import { usePerformance } from "@/perf/context";
import { useCanvasLoop } from "./useCanvasLoop";

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  hue: number;
}

const COUNTS = { high: 260, medium: 150, low: 90 } as const;

/** Fixed full-screen star field with gentle twinkle (static on low-power devices). */
export function Starfield() {
  const { tier } = usePerformance();
  const stars = useRef<Star[]>([]);
  const count = COUNTS[tier];

  const setup = useMemo(
    () => (w: number, h: number) => {
      stars.current = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.08 ? 1.1 + Math.random() * 0.9 : 0.3 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.4,
        hue: Math.random() < 0.7 ? 250 : 185,
      }));
    },
    [count],
  );

  const ref = useCanvasLoop({
    maxDpr: tier === "high" ? 2 : 1,
    animate: tier !== "low",
    setup,
    draw: ({ ctx, width, height, time }) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars.current) {
        const tw = 0.55 + 0.45 * Math.sin(time * s.speed + s.phase);
        ctx.globalAlpha = (s.r > 1 ? 0.9 : 0.6) * tw;
        ctx.fillStyle = `hsl(${s.hue} 90% 88%)`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
  });

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 bg-[#050508]" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_-10%,rgba(91,92,246,0.22),transparent_70%)]" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
