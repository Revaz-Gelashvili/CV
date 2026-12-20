import { useMemo, useRef } from "react";
import { usePerformance } from "@/perf/context";
import { useCanvasLoop } from "./useCanvasLoop";

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  /** 0 = indigo, 1 = teal, 2 = white */
  tone: number;
  /** Parallax depth for scroll drift, 0.2 (far) … 1 (near). */
  depth: number;
  /** Bright stars get a four-point flare when they peak. */
  flare: boolean;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  start: number;
  max: number;
}

const COUNTS = { high: 320, medium: 180, low: 110 } as const;
const TONES = {
  dark: ["199,210,254", "153,246,228", "255,255,255"],
  light: ["79,70,229", "13,148,136", "124,58,237"],
} as const;

/**
 * Fixed full-screen sky: stars that twinkle (some flare at their peak), drift
 * with scroll parallax, and an occasional shooting star. Behind it, slow
 * aurora gradients (CSS). Shooting stars and flares only on the high tier;
 * everything is static on low.
 */
export function Starfield() {
  const { tier } = usePerformance();
  const stars = useRef<Star[]>([]);
  const meteor = useRef<Meteor | null>(null);
  const nextMeteor = useRef(3);
  const count = COUNTS[tier];
  const rich = tier === "high";

  const setup = useMemo(
    () => (w: number, h: number) => {
      stars.current = Array.from({ length: count }, () => {
        const bright = Math.random() < 0.09;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: bright ? 1.1 + Math.random() * 0.9 : 0.35 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 2.2,
          tone: Math.random() < 0.62 ? 0 : Math.random() < 0.5 ? 1 : 2,
          depth: 0.2 + Math.random() * 0.8,
          flare: bright && Math.random() < 0.6,
        };
      });
    },
    [count],
  );

  const ref = useCanvasLoop({
    maxDpr: tier === "high" ? 1.5 : 1,
    animate: tier !== "low",
    // Slow twinkle and drift read the same at 30 fps on phones.
    fps: tier === "high" ? 60 : 30,
    setup,
    draw: ({ ctx, width, height, time }) => {
      ctx.clearRect(0, 0, width, height);
      const light = document.documentElement.dataset.theme === "light";
      const tones = light ? TONES.light : TONES.dark;
      const scroll = window.scrollY;
      const animated = tier !== "low";

      for (const s of stars.current) {
        // Sharpened sine → visible twinkle with short bright peaks.
        const wave = animated ? 0.5 + 0.5 * Math.sin(time * s.speed + s.phase) : 0.7;
        const tw = 0.15 + 0.85 * wave * wave;
        const y = (((s.y - scroll * s.depth * 0.08) % height) + height) % height;
        const alpha = (s.r > 1 ? 1 : 0.75) * tw * (light ? 0.55 : 1);
        const rgb = tones[s.tone]!;
        ctx.fillStyle = `rgba(${rgb},${alpha.toFixed(3)})`;
        if (s.r < 0.9) {
          ctx.fillRect(s.x, y, s.r * 1.6, s.r * 1.6);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
          ctx.fill();
          if (rich && s.flare && wave > 0.8) {
            const len = s.r * 9 * (wave - 0.8) * 5;
            const g = ctx.createLinearGradient(s.x - len, y, s.x + len, y);
            g.addColorStop(0, `rgba(${rgb},0)`);
            g.addColorStop(0.5, `rgba(${rgb},${(alpha * 0.9).toFixed(3)})`);
            g.addColorStop(1, `rgba(${rgb},0)`);
            ctx.fillStyle = g;
            ctx.fillRect(s.x - len, y - 0.5, len * 2, 1);
            const gv = ctx.createLinearGradient(s.x, y - len, s.x, y + len);
            gv.addColorStop(0, `rgba(${rgb},0)`);
            gv.addColorStop(0.5, `rgba(${rgb},${(alpha * 0.9).toFixed(3)})`);
            gv.addColorStop(1, `rgba(${rgb},0)`);
            ctx.fillStyle = gv;
            ctx.fillRect(s.x - 0.5, y - len, 1, len * 2);
          }
        }
      }

      // Shooting star every few seconds (high tier, dark theme).
      if (rich && !light) {
        if (!meteor.current && time > nextMeteor.current) {
          const speed = 900 + Math.random() * 500;
          const angle = Math.PI * (0.12 + Math.random() * 0.12);
          meteor.current = {
            x: Math.random() * width * 0.8,
            y: Math.random() * height * 0.35,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            start: time,
            max: 0.7 + Math.random() * 0.4,
          };
          nextMeteor.current = time + 4 + Math.random() * 6;
        }
        const m = meteor.current;
        if (m) {
          const life = time - m.start;
          const k = life / m.max;
          const hx = m.x + m.vx * life;
          const hy = m.y + m.vy * life;
          const tail = 0.12;
          const g = ctx.createLinearGradient(hx - m.vx * tail, hy - m.vy * tail, hx, hy);
          const a = Math.sin(Math.PI * Math.min(1, k)).toFixed(3);
          g.addColorStop(0, "rgba(199,210,254,0)");
          g.addColorStop(1, `rgba(238,242,255,${a})`);
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(hx - m.vx * tail, hy - m.vy * tail);
          ctx.lineTo(hx, hy);
          ctx.stroke();
          if (k >= 1) meteor.current = null;
        }
      }
    },
  });

  return (
    <div className="starfield-bg pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <div className="aurora">
        <span className="aurora-blob aurora-a" />
        <span className="aurora-blob aurora-b" />
        <span className="aurora-blob aurora-c" />
      </div>
      <div className="starfield-glow absolute inset-0" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
