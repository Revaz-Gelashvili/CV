import { useEffect, useMemo, useRef } from "react";
import { usePerformance } from "@/perf/context";
import { cn } from "@/lib/cn";
import { useCanvasLoop } from "./useCanvasLoop";

const COUNTS = { high: 2200, medium: 1200, low: 700 } as const;

/** Evenly spread points on a unit sphere (Fibonacci lattice). */
function fibonacciSphere(n: number): Float32Array {
  const pts = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = golden * i;
    pts[i * 3] = Math.cos(a) * r;
    pts[i * 3 + 1] = y;
    pts[i * 3 + 2] = Math.sin(a) * r;
  }
  return pts;
}

/** Per-point burst offsets: mostly outward along the normal, with some sideways jitter. */
function scatterField(base: Float32Array): Float32Array {
  const out = new Float32Array(base.length);
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  for (let i = 0; i < base.length; i += 3) {
    const dist = 0.85 + Math.abs(rand()) * 1.5;
    out[i] = base[i]! * dist + rand() * 0.45;
    out[i + 1] = base[i + 1]! * dist + rand() * 0.45;
    out[i + 2] = base[i + 2]! * dist + rand() * 0.45;
  }
  return out;
}

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Burst cycle (seconds): hold → burst → drift → re-assemble. 0 = sphere, 1 = scattered. */
const CYCLE = { hold: 7, burst: 1.1, drift: 1.3, gather: 2.2 } as const;
const PERIOD = CYCLE.hold + CYCLE.burst + CYCLE.drift + CYCLE.gather;
function burstAmount(time: number): number {
  const t = (time + 3) % PERIOD; // first burst ~4 s after load
  if (t < CYCLE.hold) return 0;
  const b = t - CYCLE.hold;
  if (b < CYCLE.burst) return easeOut(b / CYCLE.burst);
  const d = b - CYCLE.burst;
  if (d < CYCLE.drift) return 1;
  return 1 - easeInOut((d - CYCLE.drift) / CYCLE.gather);
}

// Teal → indigo → violet, picked by latitude.
const PALETTE: [number, number, number][] = [
  [45, 226, 195],
  [99, 102, 241],
  [161, 53, 255],
];
function colorAt(t: number): string {
  const seg = t < 0.5 ? 0 : 1;
  const k = t < 0.5 ? t * 2 : (t - 0.5) * 2;
  const a = PALETTE[seg]!;
  const b = PALETTE[seg + 1]!;
  return `rgb(${a.map((v, i) => Math.round(v + (b[i]! - v) * k)).join(",")})`;
}

/**
 * Rotating, breathing point-cloud sphere that leans toward the pointer and
 * every few seconds bursts apart and gathers back together.
 * Point count, pixel ratio and animation scale with the device tier.
 */
export function ParticleSphere({ className }: { className?: string }) {
  const { tier } = usePerformance();
  const points = useMemo(() => fibonacciSphere(COUNTS[tier]), [tier]);
  const scatter = useMemo(() => scatterField(points), [points]);
  const colors = useMemo(() => Array.from({ length: 24 }, (_, i) => colorAt(i / 23)), []);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    if (tier === "low") return;
    const onMove = (e: PointerEvent) => {
      pointer.current.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [tier]);

  const ref = useCanvasLoop({
    maxDpr: tier === "high" ? 2 : tier === "medium" ? 1.5 : 1,
    animate: tier !== "low",
    draw: ({ ctx, width, height, time }) => {
      ctx.clearRect(0, 0, width, height);
      const p = pointer.current;
      p.x += (p.tx - p.x) * 0.05;
      p.y += (p.ty - p.y) * 0.05;

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.36;
      const burst = burstAmount(time);
      const rotY = time * 0.18 + p.x * 0.6 + burst * 0.6;
      const rotX = 0.35 + p.y * 0.35;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const size = tier === "high" ? 1.6 : 1.9;

      for (let i = 0; i < points.length; i += 3) {
        let x = points[i]!;
        let y = points[i + 1]!;
        let z = points[i + 2]!;
        // Organic "breathing" displacement along the normal.
        const wobble = 1 + 0.07 * Math.sin(x * 4 + time * 1.3) * Math.cos(y * 5 - time * 0.9);
        x = x * wobble + (scatter[i]! - x) * burst;
        y = y * wobble + (scatter[i + 1]! - y) * burst;
        z = z * wobble + (scatter[i + 2]! - z) * burst;
        // Rotate around Y, then X.
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y1 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        const depth = Math.min(1, Math.max(0, (z2 + 1.1) / 2.2)); // 0 (back) … 1 (front)
        const persp = 0.75 + depth * 0.45;
        const sx = cx + x1 * radius * persp;
        const sy = cy + y1 * radius * persp;
        ctx.globalAlpha = (0.12 + depth * 0.88) * (1 - burst * 0.35);
        const lat = Math.min(1, Math.max(0, (points[i + 1]! + 1) / 2));
        ctx.fillStyle = colors[Math.round(lat * 23)] ?? colors[0]!;
        const s = size * (0.5 + depth);
        ctx.fillRect(sx, sy, s, s);
      }
      ctx.globalAlpha = 1;
    },
  });

  return <canvas ref={ref} aria-hidden="true" className={cn("h-full w-full", className)} />;
}
