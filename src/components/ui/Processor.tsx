import { useEffect, useMemo, useRef } from "react";
import { usePerformance } from "@/perf/context";
import { cn } from "@/lib/cn";

const VIEW = 400;
const C = VIEW / 2;
const PKG = 75; // package half-size (viewBox units)
const OFFSETS = [-56, -42, -28, -14, 0, 14, 28, 42, 56];

interface Trace {
  d: string;
  end: [number, number];
}

/**
 * Circuit traces fanning out from the package. Outer traces turn earlier so
 * the 45° segments stay parallel and never cross.
 */
function buildTraces(): Trace[] {
  const traces: Trace[] = [];
  for (let side = 0; side < 4; side++) {
    const a = (side * Math.PI) / 2;
    const rot = (x: number, y: number): [number, number] => [
      C + x * Math.cos(a) - y * Math.sin(a),
      C + x * Math.sin(a) + y * Math.cos(a),
    ];
    OFFSETS.forEach((o, i) => {
      const sign = Math.sign(o);
      const turn = 125 - Math.abs(o) * 0.5;
      const diag = Math.abs(o) * 0.35;
      const tail = 18 + ((i * 29 + side * 13) % 5) * 11;
      const pts: [number, number][] = [
        [PKG + 10, o],
        [turn, o],
        [turn + diag, o + sign * diag],
        [turn + diag + tail, o + sign * diag],
      ];
      const r = pts.map(([x, y]) => rot(x, y));
      traces.push({
        d: `M${r.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")}`,
        end: r[3]!,
      });
    });
  }
  return traces;
}

/** Pins along each edge of the package. */
function buildPins(): { x: number; y: number; w: number; h: number }[] {
  const pins: { x: number; y: number; w: number; h: number }[] = [];
  for (const o of OFFSETS) {
    pins.push({ x: C + PKG, y: C + o - 3, w: 10, h: 6 });
    pins.push({ x: C - PKG - 10, y: C + o - 3, w: 10, h: 6 });
    pins.push({ x: C + o - 3, y: C + PKG, w: 6, h: 10 });
    pins.push({ x: C + o - 3, y: C - PKG - 10, w: 6, h: 10 });
  }
  return pins;
}

const SPARKS = [
  { x: 14, y: 18, s: 1, d: 0 },
  { x: 84, y: 12, s: 0.7, d: 1.1 },
  { x: 90, y: 74, s: 0.9, d: 0.5 },
  { x: 10, y: 80, s: 0.6, d: 1.7 },
  { x: 50, y: 4, s: 0.55, d: 2.3 },
  { x: 96, y: 44, s: 0.5, d: 0.8 },
  { x: 4, y: 46, s: 0.65, d: 1.4 },
  { x: 62, y: 94, s: 0.6, d: 2 },
];

/** Glowing processor with live circuit traces, used as the hub of StackHub. */
export function Processor({ className, label = "</>" }: { className?: string; label?: string }) {
  const { tier } = usePerformance();
  const traces = useMemo(buildTraces, []);
  const pins = useMemo(buildPins, []);
  const svgRef = useRef<SVGSVGElement>(null);
  const pulses = tier === "high" ? traces.filter((_, i) => i % 3 === 0) : [];

  // SMIL pulses ignore CSS animation-play-state, so pause them off-screen.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || pulses.length === 0 || typeof IntersectionObserver === "undefined") return;
    if (typeof svg.pauseAnimations !== "function") return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) svg.unpauseAnimations();
      else svg.pauseAnimations();
    });
    io.observe(svg);
    return () => io.disconnect();
  }, [pulses.length]);

  return (
    <div className={cn("processor theme-dark relative aspect-square", className)}>
      <div aria-hidden="true" className="processor-glow" />
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEW} ${VIEW}`}
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="proc-trace" x1="0" x2="1">
            <stop offset="0" stopColor="#e0e7ff" />
            <stop offset="1" stopColor="#818cf8" />
          </linearGradient>
          <linearGradient id="proc-pin" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#c7d2fe" />
            <stop offset="1" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="proc-pkg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#262262" />
            <stop offset="1" stopColor="#0d0b2a" />
          </linearGradient>
          <radialGradient id="proc-pad">
            <stop offset="0" stopColor="#e0e7ff" />
            <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
          </radialGradient>
        </defs>

        {traces.map((t, i) => (
          <g key={i}>
            <path d={t.d} className="proc-trace-base" />
            <path
              d={t.d}
              className="proc-trace-flow"
              style={{ animationDelay: `${(i % 9) * 0.28 + Math.floor(i / 9) * 0.6}s` }}
            />
          </g>
        ))}
        {traces.map((t, i) => (
          <g key={`pad-${i}`}>
            <circle cx={t.end[0]} cy={t.end[1]} r="6" fill="url(#proc-pad)" opacity="0.45" />
            <circle cx={t.end[0]} cy={t.end[1]} r="2.6" className="proc-pad" />
          </g>
        ))}

        {pulses.map((t, i) => (
          <circle key={`pulse-${i}`} r="2.4" className="proc-pulse">
            <animateMotion
              dur="2.6s"
              begin={`${(i * 0.37).toFixed(2)}s`}
              repeatCount="indefinite"
              path={t.d}
              keyPoints={i % 2 ? "1;0" : "0;1"}
              keyTimes="0;1"
              calcMode="linear"
            />
          </circle>
        ))}

        {/* Package with pins */}
        {pins.map((p, i) => (
          <rect key={i} {...p} rx="1.5" fill="url(#proc-pin)" opacity="0.9" />
        ))}
        <rect
          x={C - PKG}
          y={C - PKG}
          width={PKG * 2}
          height={PKG * 2}
          rx="22"
          fill="url(#proc-pkg)"
          stroke="rgba(165,180,252,0.55)"
          strokeWidth="1.5"
        />
        <rect
          x={C - PKG + 7}
          y={C - PKG + 7}
          width={PKG * 2 - 14}
          height={PKG * 2 - 14}
          rx="17"
          fill="none"
          stroke="rgba(165,180,252,0.18)"
          strokeDasharray="2 4"
        />
        <circle cx={C - PKG + 14} cy={C - PKG + 14} r="2.5" fill="#a5b4fc" opacity="0.8" />
      </svg>

      {/* Medium tier: traces "light up" via one pulsing layer (opacity only) */}
      {tier === "medium" && (
        <svg
          viewBox={`0 0 ${VIEW} ${VIEW}`}
          className="proc-glow-traces absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          {traces.map((t, i) => (
            <path key={i} d={t.d} />
          ))}
        </svg>
      )}

      {/* Die: HTML so it can use conic borders, blend and blur cheaply */}
      <div className="proc-die absolute top-1/2 left-1/2 grid aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[22%]">
        <span className="proc-core" aria-hidden="true" />
        <span className="relative flex flex-col items-center">
          <span className="font-mono text-[clamp(1.4rem,5.5vw,2.6rem)] leading-none font-bold text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.55)]">
            {label}
          </span>
          <span className="mt-1.5 font-mono text-[clamp(0.45rem,1.4vw,0.62rem)] tracking-[0.25em] text-white/70">
            RG·25
          </span>
        </span>
      </div>

      {tier !== "low" &&
        SPARKS.map((s, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="proc-spark absolute"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.s * 1.1}rem`,
              animationDelay: `${s.d}s`,
            }}
          >
            <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" />
          </svg>
        ))}
    </div>
  );
}
