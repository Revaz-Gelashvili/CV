import { useEffect, useMemo, useRef, type RefObject } from "react";
import { usePerformance } from "@/perf/context";
import { useCanvasLoop } from "./useCanvasLoop";

const COUNTS = { high: 2600, medium: 1400, low: 700 } as const;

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

/**
 * Where each point flies when the sphere bursts: far out along its normal
 * (1.5–8 radii) with a random sideways kick, so the cloud fills the screen.
 */
function scatterField(base: Float32Array): Float32Array {
  const out = new Float32Array(base.length);
  let seed = 11;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  for (let i = 0; i < base.length; i += 3) {
    const dist = 1.5 + Math.abs(rand()) ** 1.6 * 6.5;
    out[i] = base[i]! * dist + rand() * 1.4;
    out[i + 1] = base[i + 1]! * dist + rand() * 1.4;
    out[i + 2] = base[i + 2]! * dist + rand() * 1.2;
  }
  return out;
}

// Colour ramps by latitude, per theme.
const RAMPS = {
  dark: [
    [45, 226, 195],
    [99, 102, 241],
    [161, 53, 255],
  ],
  light: [
    [13, 148, 136],
    [79, 70, 229],
    [147, 51, 234],
  ],
} as const;
const COLOR_STEPS = 8;
const ALPHA_STEPS = 6;

function ramp(theme: keyof typeof RAMPS): string[] {
  const stops = RAMPS[theme];
  return Array.from({ length: COLOR_STEPS }, (_, i) => {
    const t = i / (COLOR_STEPS - 1);
    const seg = t < 0.5 ? 0 : 1;
    const k = t < 0.5 ? t * 2 : (t - 0.5) * 2;
    const a = stops[seg]!;
    const b = stops[seg + 1]!;
    return `rgb(${a.map((v, j) => Math.round(v + (b[j]! - v) * k)).join(",")})`;
  });
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

interface Props {
  /** Square element in the hero that the sphere is centred on and sized to. */
  anchor: RefObject<HTMLElement | null>;
}

/**
 * Point-cloud sphere behind the hero. Scrolling past a threshold plays a
 * burst into a screen-wide cloud of particles; scrolling back to the top
 * plays the gathering. Scroll starts the motion but never drives it.
 *
 * Drawn on a fixed, full-viewport canvas so the particles can leave the hero.
 * Points are bucketed by colour and depth and each bucket is filled as one
 * path (≈50 fills per frame instead of thousands of style changes). The loop
 * sleeps once the cloud has fully dispersed off-screen.
 */
export function ParticleSphere({ anchor }: Props) {
  const { tier } = usePerformance();
  const animate = tier !== "low";
  const n = COUNTS[tier];
  const points = useMemo(() => fibonacciSphere(n), [n]);
  const scatter = useMemo(() => scatterField(points), [points]);
  const colorIndex = useMemo(() => {
    const idx = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      idx[i] = Math.round(((points[i * 3 + 1]! + 1) / 2) * (COLOR_STEPS - 1));
    }
    return idx;
  }, [points, n]);
  const palettes = useMemo(() => ({ dark: ramp("dark"), light: ramp("light") }), []);

  // Per-bucket coordinate buffers (x, y, size), reused every frame.
  const buckets = useMemo(
    () =>
      Array.from({ length: COLOR_STEPS * ALPHA_STEPS }, () => ({
        data: new Float32Array(n * 3),
        count: 0,
      })),
    [n],
  );

  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const burst = useRef(0);
  const tween = useRef({ from: 0, to: 0, start: 0, dur: 1 });

  useEffect(() => {
    if (!animate) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [animate]);

  const ref = useCanvasLoop({
    maxDpr: tier === "high" ? 1.75 : tier === "medium" ? 1.25 : 1,
    animate,
    wakeOn: (wake) => {
      window.addEventListener("scroll", wake, { passive: true });
      return () => window.removeEventListener("scroll", wake);
    },
    draw: ({ ctx, width, height, time }) => {
      ctx.clearRect(0, 0, width, height);
      // Anchor box in canvas coordinates (the canvas is fixed on capable
      // devices, absolute inside the hero on the low tier).
      const anchorBox = anchor.current?.getBoundingClientRect();
      const canvasBox = ref.current?.getBoundingClientRect();
      const box =
        anchorBox && canvasBox
          ? {
              left: anchorBox.left - canvasBox.left,
              top: anchorBox.top - canvasBox.top,
              width: anchorBox.width,
              bottom: anchorBox.bottom - canvasBox.top,
            }
          : null;
      if (!box) return false;

      // Scroll only triggers the burst; the motion itself is a fixed-length
      // tween, so fast or jittery scrolling can't scrub it. Hysteresis keeps
      // it from flickering around the threshold.
      const y = window.scrollY;
      const tw = tween.current;
      const want = !animate ? 0 : y > height * 0.22 ? 1 : y < height * 0.08 ? 0 : tw.to;
      if (want !== tw.to) {
        tw.from = burst.current;
        tw.to = want;
        tw.start = time;
        tw.dur = 0.5 + 0.9 * Math.abs(want - tw.from);
      }
      const k = Math.min(1, (time - tw.start) / tw.dur);
      burst.current = tw.from + (tw.to - tw.from) * easeInOut(k);
      const b = burst.current;

      // Fully dispersed and scrolled away: nothing to draw, sleep until scroll.
      if (b === 1 && box.bottom < -height * 0.4) return false;

      const p = pointer.current;
      p.x += (p.tx - p.x) * 0.05;
      p.y += (p.ty - p.y) * 0.05;

      const cx = box.left + box.width / 2;
      const cy = box.top + box.width / 2;
      const radius = box.width * 0.36;
      const rotY = time * 0.18 + p.x * 0.6 + b * 1.2;
      const rotX = 0.35 + p.y * 0.35 - b * 0.4;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const baseSize = tier === "high" ? 1.5 : 1.8;
      const light = document.documentElement.dataset.theme === "light";
      const colors = light ? palettes.light : palettes.dark;
      const fade = 1 - b * 0.35;

      for (const bucket of buckets) bucket.count = 0;

      for (let i = 0, k = 0; k < n; i += 3, k++) {
        let x = points[i]!;
        let y = points[i + 1]!;
        let z = points[i + 2]!;
        // Organic breathing plus a slow drift once scattered.
        const wobble = 1 + 0.07 * Math.sin(x * 4 + time * 1.3) * Math.cos(y * 5 - time * 0.9);
        const drift = b * 0.25 * Math.sin(time * 0.6 + k);
        x = x * wobble + (scatter[i]! + drift - x) * b;
        y = y * wobble + (scatter[i + 1]! - drift - y) * b;
        z = z * wobble + (scatter[i + 2]! - z) * b;

        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y1 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        // Perspective: particles flying toward the viewer grow and spread.
        const persp = 2.6 / Math.max(0.6, 2.6 - z2 * 0.55);
        const sx = cx + x1 * radius * persp;
        const sy = cy + y1 * radius * persp;
        if (sx < -10 || sy < -10 || sx > width + 10 || sy > height + 10) continue;

        const depth = Math.min(1, Math.max(0, (z2 + 1.2) / 2.4));
        const level = Math.min(ALPHA_STEPS - 1, Math.floor(depth * ALPHA_STEPS));
        const bucket = buckets[colorIndex[k]! * ALPHA_STEPS + level]!;
        const s = baseSize * (0.5 + depth) * Math.min(3, persp);
        const o = bucket.count * 3;
        bucket.data[o] = sx;
        bucket.data[o + 1] = sy;
        bucket.data[o + 2] = s;
        bucket.count++;
      }

      for (let c = 0; c < COLOR_STEPS; c++) {
        ctx.fillStyle = colors[c]!;
        for (let a = 0; a < ALPHA_STEPS; a++) {
          const bucket = buckets[c * ALPHA_STEPS + a]!;
          if (bucket.count === 0) continue;
          ctx.globalAlpha = (0.14 + ((a + 0.5) / ALPHA_STEPS) * 0.86) * fade * (light ? 0.9 : 1);
          ctx.beginPath();
          const d = bucket.data;
          for (let j = 0; j < bucket.count * 3; j += 3)
            ctx.rect(d[j]!, d[j + 1]!, d[j + 2]!, d[j + 2]!);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      return true;
    },
  });

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={
        animate
          ? "sphere-layer pointer-events-none fixed inset-0 -z-[5] h-full w-full"
          : "pointer-events-none absolute inset-0 h-full w-full"
      }
    />
  );
}
