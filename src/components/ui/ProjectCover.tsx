import type { CSSProperties, ReactNode } from "react";
import type { CoverKind } from "@/data/projects";
import { cn } from "@/lib/cn";
import { usePerformance } from "@/perf/context";

/** Accent pair per cover: glow colour and secondary tint, all on the site's indigo base. */
const ACCENTS: Record<CoverKind, [string, string]> = {
  estate: ["#818cf8", "#a855f7"],
  books: ["#e8b86d", "#a78bfa"],
  voice: ["#2de2c3", "#6366f1"],
  movies: ["#f472b6", "#8b5cf6"],
  currency: ["#34d399", "#2de2c3"],
  search: ["#fbbf24", "#f472b6"],
  weather: ["#38bdf8", "#818cf8"],
  orbit: ["#c084fc", "#e879f9"],
};

const glyph = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const GLYPHS: Record<CoverKind, ReactNode> = {
  estate: (
    <>
      <path {...glyph} d="M3 10.5 12 3l9 7.5" />
      <path {...glyph} d="M5 9v11h14V9" />
      <path {...glyph} d="M10 20v-6h4v6" />
    </>
  ),
  books: (
    <>
      <path
        {...glyph}
        d="M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5z"
      />
      <path {...glyph} d="M12 6v13.5" />
    </>
  ),
  voice: (
    <>
      <rect {...glyph} x="9" y="2" width="6" height="12" rx="3" />
      <path {...glyph} d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8" />
    </>
  ),
  movies: (
    <>
      <rect {...glyph} x="2" y="4" width="20" height="16" rx="3" />
      <path {...glyph} d="m10 9 5 3-5 3z" />
    </>
  ),
  currency: (
    <>
      <path {...glyph} d="M4 8h14l-3-3M20 16H6l3 3" />
    </>
  ),
  search: (
    <>
      <circle {...glyph} cx="11" cy="11" r="7" />
      <path {...glyph} d="m20 20-3.5-3.5" />
    </>
  ),
  weather: (
    <>
      <path {...glyph} d="M12 2v2M4.9 4.9l1.4 1.4M2 12h2M19.1 4.9l-1.4 1.4" />
      <path {...glyph} d="M8 12a4 4 0 0 1 7.5-2" />
      <path {...glyph} d="M17.5 20H9a4 4 0 1 1 .9-7.9A5 5 0 0 1 19 14.5a3 3 0 0 1-1.5 5.5z" />
    </>
  ),
  orbit: (
    <>
      <circle {...glyph} cx="12" cy="12" r="3" />
      <ellipse {...glyph} cx="12" cy="12" rx="10" ry="4" transform="rotate(-25 12 12)" />
    </>
  ),
};

/** Book spines for the "books" cover: [width, height], laid out left to right. */
const SPINES: readonly (readonly [number, number])[] = [
  [14, 52],
  [18, 60],
  [12, 46],
  [22, 64],
  [16, 56],
  [11, 42],
  [20, 58],
  [14, 50],
  [18, 62],
  [12, 44],
  [24, 66],
  [16, 54],
  [14, 48],
  [20, 60],
  [12, 46],
  [18, 56],
];
/** Left edge of each spine: 3px gaps, a little extra room before each leaning book. */
const SPINE_X: readonly number[] = SPINES.reduce<number[]>((xs, _, i) => {
  const prev = SPINES[i - 1];
  xs.push(prev ? (xs[i - 1] ?? 0) + prev[0] + 3 + (i % 6 === 4 ? 6 : 0) : -6);
  return xs;
}, []);
const SHELVES = [92, 182] as const;

/** Kind-specific background drawing, 320×200, cropped to fill. */
/** `motion` false: SMIL is skipped (it ignores CSS pausing and repaints the SVG). */
function Scene({ kind, motion }: { kind: CoverKind; motion: boolean }) {
  switch (kind) {
    case "estate":
      return (
        <>
          {/* Street map */}
          {[
            "M-10 150 C 80 120 140 170 330 110",
            "M40 -10 C 70 80 30 140 90 210",
            "M220 -10 C 200 70 260 120 240 210",
            "M-10 60 L 330 40",
          ].map((d) => (
            <path key={d} d={d} className="cover-line" strokeWidth="6" />
          ))}
          {[
            [110, 60, 40, 26],
            [262, 64, 44, 30],
            [130, 156, 34, 24],
            [12, 86, 34, 40],
          ].map(([x, y, w, h]) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={w}
              height={h}
              rx="5"
              className="cover-block"
            />
          ))}
          {[
            [70, 92, 0],
            [250, 140, 0.8],
            [196, 44, 1.6],
          ].map(([x, y, d]) => (
            <g key={`${x}`} transform={`translate(${x} ${y})`}>
              <circle r="14" className="cover-ring" style={{ animationDelay: `${d}s` }} />
              <path
                d="M0 6s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"
                className="cover-accent-fill"
                transform="translate(0 -6)"
              />
              <circle r="2.2" cy="-11" fill="#0b0b14" />
            </g>
          ))}
        </>
      );
    case "books":
      return (
        <>
          {/* Two shelves of antique book spines */}
          {SHELVES.map((base) => (
            <g key={base}>
              {SPINES.map(([w, h], i) => {
                const x = SPINE_X[i] ?? 0;
                const lean = i % 6 === 4;
                return (
                  <g key={i} transform={lean ? `rotate(-11 ${x + w} ${base})` : undefined}>
                    <rect
                      x={x}
                      y={base - h}
                      width={w}
                      height={h}
                      rx="2"
                      className={i % 3 === 1 ? "cover-block" : "cover-poster"}
                      style={{ animationDelay: `${((i + base) % 5) * 0.5}s` }}
                    />
                    {i % 3 === 0 && (
                      <rect
                        x={x + 2}
                        y={base - h + 9}
                        width={w - 4}
                        height="3"
                        rx="1"
                        className="cover-spine-band"
                      />
                    )}
                  </g>
                );
              })}
              <path d={`M-10 ${base + 2} H330`} className="cover-shelf" />
            </g>
          ))}
        </>
      );
    case "voice":
      return (
        <>
          <path d="M60 100 C 120 30 200 30 260 100" className="cover-dash" />
          {motion ? (
            <circle r="3" className="cover-accent-fill">
              <animateMotion
                dur="2.4s"
                repeatCount="indefinite"
                path="M60 100 C 120 30 200 30 260 100"
                keyPoints="0;1;0"
                keyTimes="0;0.5;1"
                calcMode="linear"
              />
            </circle>
          ) : (
            <circle cx="160" cy="47.5" r="3" className="cover-accent-fill" />
          )}
          {[60, 260].map((x) => (
            <g key={x}>
              <circle cx={x} cy="100" r="18" className="cover-ring-static" />
              <circle cx={x} cy="95" r="5" className="cover-accent-fill" />
              <path d={`M${x - 9} 110 a9 7 0 0 1 18 0`} className="cover-accent-fill" />
            </g>
          ))}
          {Array.from({ length: 21 }, (_, i) => {
            const h = 8 + ((i * 37) % 11) * 3.2;
            return (
              <rect
                key={i}
                x={102 + i * 5.6}
                y={160 - h / 2}
                width="3"
                height={h}
                rx="1.5"
                className="cover-bar"
                style={{ animationDelay: `${(i % 7) * 0.12}s` }}
              />
            );
          })}
        </>
      );
    case "movies":
      return (
        <g transform="rotate(-12 160 100)">
          {Array.from({ length: 18 }, (_, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            return (
              <rect
                key={i}
                x={-6 + col * 58}
                y={-20 + row * 84 + (col % 2) * 22}
                width="48"
                height="72"
                rx="7"
                className="cover-poster"
                style={{ animationDelay: `${(i % 5) * 0.4}s` }}
              />
            );
          })}
        </g>
      );
    case "currency":
      return (
        <>
          <path
            d="M0 160 L40 140 L80 150 L120 112 L160 122 L200 84 L240 96 L280 58 L320 66 L320 200 L0 200 Z"
            className="cover-area"
          />
          <path
            d="M0 160 L40 140 L80 150 L120 112 L160 122 L200 84 L240 96 L280 58 L320 66"
            className="cover-stroke"
          />
          {[
            [60, 64, "₾"],
            [262, 146, "$"],
          ].map(([x, y, s]) => (
            <g
              key={s as string}
              className="cover-float"
              style={{ animationDelay: s === "$" ? "1.2s" : "0s" }}
            >
              <circle cx={x as number} cy={y as number} r="17" className="cover-coin" />
              <text
                x={x as number}
                y={(y as number) + 6}
                textAnchor="middle"
                className="cover-coin-text"
              >
                {s}
              </text>
            </g>
          ))}
        </>
      );
    case "search":
      return (
        <>
          <rect x="70" y="40" width="180" height="26" rx="13" className="cover-block" />
          <circle cx="88" cy="53" r="5" className="cover-stroke" />
          <rect x="102" y="50" width="70" height="6" rx="3" className="cover-type" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect
              key={i}
              x={10 + i * 40}
              y="150"
              width="34"
              height="26"
              rx="4"
              className="cover-poster"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          ))}
          <path d="M0 144 H320 M0 182 H320" className="cover-line" strokeWidth="2" />
        </>
      );
    case "weather":
      return (
        <>
          <g className="cover-spin" style={{ transformOrigin: "250px 60px" }}>
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d="M250 22 V32"
                className="cover-stroke"
                transform={`rotate(${i * 30} 250 60)`}
              />
            ))}
          </g>
          <circle cx="250" cy="60" r="18" className="cover-sun" />
          <path
            d="M40 150 a22 22 0 0 1 40 -14 a28 28 0 0 1 52 8 a18 18 0 0 1 -4 36 H52 a20 20 0 0 1 -12 -30z"
            className="cover-cloud cover-float"
          />
          <text x="270" y="170" textAnchor="end" className="cover-temp">
            24°
          </text>
        </>
      );
    case "orbit":
      return (
        <>
          <ellipse
            cx="160"
            cy="100"
            rx="130"
            ry="44"
            className="cover-dash"
            transform="rotate(-14 160 100)"
          />
          <ellipse
            cx="160"
            cy="100"
            rx="90"
            ry="28"
            className="cover-dash"
            transform="rotate(-14 160 100)"
          />
          <g className="cover-spin" style={{ transformOrigin: "160px 100px" }}>
            <circle cx="290" cy="100" r="4" className="cover-accent-fill" />
            <circle cx="30" cy="100" r="2.5" className="cover-accent-fill" />
          </g>
        </>
      );
  }
}

/** Illustrated cover in the site's palette, replacing third-party screenshots. */
export function ProjectCover({
  kind,
  label,
  featured = false,
  className,
}: {
  kind: CoverKind;
  label: string;
  featured?: boolean;
  className?: string;
}) {
  const [a, b] = ACCENTS[kind];
  const { tier } = usePerformance();
  return (
    <div
      aria-hidden="true"
      className={cn("project-cover theme-dark relative isolate overflow-hidden", className)}
      style={{ "--ca": a, "--cb": b } as CSSProperties}
    >
      <svg
        viewBox="0 0 320 200"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <Scene kind={kind} motion={tier === "high"} />
      </svg>
      {featured && (
        <>
          {/* Floating listing cards (skeleton UI, no real data) */}
          <div className="cover-card cover-float absolute top-[14%] left-[8%] hidden w-[34%] max-w-56 rounded-2xl p-3 sm:block">
            <div className="h-16 rounded-xl bg-gradient-to-br from-indigo/50 to-violet/30" />
            <div className="mt-3 h-2 w-3/4 rounded-full bg-white/25" />
            <div className="mt-2 h-2 w-1/2 rounded-full bg-white/12" />
            <div className="mt-3 flex gap-1.5">
              <span className="h-4 w-10 rounded-full bg-teal/40" />
              <span className="h-4 w-8 rounded-full bg-white/10" />
            </div>
          </div>
          <div
            className="cover-card cover-float absolute right-[7%] bottom-[16%] hidden w-[30%] max-w-52 rounded-2xl p-3 sm:block"
            style={{ animationDelay: "1.4s" }}
          >
            <div className="flex items-center gap-2">
              <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-teal/70 to-indigo/60" />
              <div className="flex-1">
                <div className="h-2 w-4/5 rounded-full bg-white/25" />
                <div className="mt-1.5 h-2 w-1/2 rounded-full bg-white/12" />
              </div>
            </div>
            <div className="mt-3 h-10 rounded-lg bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.06)_0_10px,transparent_10px_14px)]" />
          </div>
        </>
      )}
      <div className="absolute inset-0 grid place-items-center">
        <span className="cover-icon grid h-16 w-16 place-items-center rounded-2xl sm:h-[4.5rem] sm:w-[4.5rem]">
          <svg viewBox="0 0 24 24" className="h-8 w-8 text-white sm:h-9 sm:w-9">
            {GLYPHS[kind]}
          </svg>
        </span>
      </div>
      <span className="cover-chip absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full px-3 py-1 font-mono text-[0.68rem] text-white/80">
        {label}
      </span>
    </div>
  );
}
