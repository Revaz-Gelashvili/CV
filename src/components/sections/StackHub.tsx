import { useTranslation } from "react-i18next";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ITEMS = ["frontend", "uiux", "responsive", "performance"] as const;

/** Decorative circuit traces radiating from the chip (generated, not hand-drawn). */
function Circuit() {
  const traces: string[] = [];
  const dots: [number, number][] = [];
  const C = 160; // centre of the 320×320 viewBox
  const half = 62; // chip half-size
  for (let side = 0; side < 4; side++) {
    for (let i = 0; i < 7; i++) {
      const off = -48 + i * 16;
      const len = 30 + ((i * 37 + side * 11) % 4) * 14;
      const bend = ((i + side) % 3) - 1; // -1, 0, 1
      // Build in "right side" coordinates, then rotate by side × 90°.
      const pts: [number, number][] = [
        [half, off],
        [half + len * 0.45, off],
        [half + len * 0.7, off + bend * 12],
        [half + len, off + bend * 12],
      ];
      const rot = (x: number, y: number): [number, number] => {
        const a = (side * Math.PI) / 2;
        return [C + x * Math.cos(a) - y * Math.sin(a), C + x * Math.sin(a) + y * Math.cos(a)];
      };
      const r = pts.map(([x, y]) => rot(x, y));
      traces.push(`M${r.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")}`);
      dots.push(r[3]!);
    }
  }
  return (
    <svg viewBox="0 0 320 320" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {traces.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="rgba(129,140,248,0.35)" strokeWidth="1.2" />
          <path
            d={d}
            fill="none"
            stroke="url(#trace)"
            strokeWidth="1.6"
            className="circuit-trace"
            style={{ animationDelay: `${(i % 7) * 0.35}s` }}
          />
        </g>
      ))}
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill="#8b8cff" />
      ))}
      <defs>
        <linearGradient id="trace" x1="0" x2="1">
          <stop offset="0" stopColor="#a5b4fc" stopOpacity="0.9" />
          <stop offset="1" stopColor="#6366f1" stopOpacity="0.5" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function StackHub() {
  const { t } = useTranslation();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.25 });

  const card = (key: (typeof ITEMS)[number], i: number) => (
    <li
      key={key}
      className={cn(
        "hub-card relative rounded-2xl p-5 text-center transition-all duration-700",
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      )}
      style={{ transitionDelay: `${i * 90}ms` }}
    >
      <p className="font-semibold text-white">{t(`stack.${key}.title`)}</p>
      <p className="mt-2 text-sm text-white/60">{t(`stack.${key}.desc`)}</p>
    </li>
  );

  return (
    <section id="stack" aria-labelledby="stack-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="stack-title"
          index="01"
          eyebrow="Stack"
          title={t("stack.title")}
          subtitle={t("stack.subtitle")}
        />

        <div
          ref={ref}
          className={cn(
            "hub grid items-center gap-10 lg:grid-cols-[1fr_7rem_auto] lg:gap-0",
            inView && "is-visible",
          )}
        >
          {/* 2×2 cards, joined by short bars like a circuit board */}
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10">{ITEMS.map(card)}</ul>

          {/* Connectors from both card rows into the chip */}
          <svg
            viewBox="0 0 112 100"
            preserveAspectRatio="none"
            className="hidden h-[70%] w-full lg:block"
            aria-hidden="true"
          >
            {["M0,25 C56,25 50,50 112,50", "M0,75 C56,75 50,50 112,50"].map((d) => (
              <g key={d}>
                <path
                  d={d}
                  fill="none"
                  stroke="rgba(99,102,241,0.35)"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={d}
                  fill="none"
                  stroke="#a5b4fc"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  pathLength={1}
                  className="hub-pulse"
                />
              </g>
            ))}
          </svg>

          {/* The chip */}
          <div className="relative mx-auto aspect-square w-[min(80vw,20rem)]">
            <Circuit />
            <div className="hub-chip absolute top-1/2 left-1/2 grid aspect-square w-[38.75%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[22%]">
              <span className="font-mono text-[clamp(1.6rem,6vw,2.6rem)] font-bold text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.45)]">
                {"</>"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
