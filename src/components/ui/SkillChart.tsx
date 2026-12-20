import { useId } from "react";
import { skills } from "@/data/skills";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";

const W = 420;
const H = 150;
const PAD = { l: 26, r: 10, t: 12, b: 24 };

/** Smooth area chart of the skill levels (real data from data/skills). */
export function SkillChart({ className }: { className?: string }) {
  const id = useId();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const step = (W - PAD.l - PAD.r) / (skills.length - 1);
  const pts = skills.map((s, i) => ({
    x: PAD.l + i * step,
    y: PAD.t + (1 - s.level / 100) * (H - PAD.t - PAD.b),
    s,
  }));

  // Catmull-Rom → cubic Bézier for a smooth line.
  const line = pts
    .map((p, i) => {
      if (i === 0) return `M${p.x},${p.y}`;
      const p0 = pts[i - 2] ?? pts[i - 1]!;
      const p1 = pts[i - 1]!;
      const p3 = pts[i + 1] ?? p;
      const c1 = `${p1.x + (p.x - p0.x) / 6},${p1.y + (p.y - p0.y) / 6}`;
      const c2 = `${p.x - (p3.x - p1.x) / 6},${p.y - (p3.y - p1.y) / 6}`;
      return `C${c1} ${c2} ${p.x},${p.y}`;
    })
    .join(" ");
  const area = `${line} L${pts.at(-1)!.x},${H - PAD.b} L${PAD.l},${H - PAD.b} Z`;
  const peak = pts.reduce((a, b) => (b.s.level > a.s.level ? b : a));

  return (
    <div ref={ref} className={cn("skill-chart", inView && "is-visible", className)}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Skill levels chart">
        <defs>
          <linearGradient id={`${id}-stroke`} x1="0" x2="1">
            <stop offset="0" stopColor="#ec4899" />
            <stop offset="0.5" stopColor="#a135ff" />
            <stop offset="1" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#6366f1" stopOpacity="0.35" />
            <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 50, 100].map((v) => {
          const y = PAD.t + (1 - v / 100) * (H - PAD.t - PAD.b);
          return (
            <g key={v}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} stroke="rgba(255,255,255,0.06)" />
              <text x={0} y={y + 3} fill="rgba(255,255,255,0.35)" fontSize="9">
                {v}
              </text>
            </g>
          );
        })}
        <path d={area} fill={`url(#${id}-fill)`} className="chart-area" />
        <path
          d={line}
          fill="none"
          stroke={`url(#${id}-stroke)`}
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={1}
          className="chart-line"
        />
        {pts.map((p) => (
          <text
            key={p.s.name}
            x={p.x}
            y={H - 6}
            textAnchor="middle"
            fill="rgba(255,255,255,0.4)"
            fontSize="8.5"
          >
            {p.s.name.split(" ")[0]!.slice(0, 5)}
          </text>
        ))}
        <circle cx={peak.x} cy={peak.y} r="4.5" fill="#6366f1" stroke="#fff" strokeWidth="2" />
        <g transform={`translate(${Math.min(peak.x + 8, W - 92)},${peak.y + 6})`}>
          <rect
            width="84"
            height="30"
            rx="6"
            fill="rgba(20,20,32,0.95)"
            stroke="rgba(255,255,255,0.12)"
          />
          <text x="8" y="13" fill="#fff" fontSize="9">
            {peak.s.name}
          </text>
          <text x="8" y="24" fill="rgba(255,255,255,0.6)" fontSize="8.5">
            {peak.s.level}%
          </text>
        </g>
      </svg>
    </div>
  );
}
