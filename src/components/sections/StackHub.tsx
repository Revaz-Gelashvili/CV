import type { CSSProperties, ComponentType, SVGProps } from "react";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";
import { useTranslation } from "react-i18next";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";
import { Puzzle, Rocket, Target, TrendUp } from "@/components/ui/Icons";
import { Processor } from "@/components/ui/Processor";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** The CV's four "Key strengths". */
const ITEMS: {
  key: "business" | "adapt" | "precision" | "problem";
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}[] = [
  { key: "business", icon: TrendUp },
  { key: "adapt", icon: Rocket },
  { key: "precision", icon: Target },
  { key: "problem", icon: Puzzle },
];

export function StackHub() {
  const { t } = useTranslation();
  const pauseRef = usePauseOffscreen<HTMLElement>();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      ref={pauseRef}
      id="stack"
      aria-labelledby="stack-title"
      className="overflow-hidden py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="stack-title"
          index="01"
          eyebrow={t("stack.eyebrow")}
          title={t("stack.title")}
          subtitle={t("stack.subtitle")}
        />

        <div
          ref={ref}
          className={cn(
            "hub grid items-center gap-12 lg:grid-cols-[1fr_5rem_auto] lg:gap-0",
            inView && "is-visible",
          )}
        >
          {/* 2×2 cards, joined by short bars like a circuit board */}
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10">
            {ITEMS.map(({ key, icon: Icon }, i) => (
              <li
                key={key}
                className="hub-card rise-card relative rounded-2xl p-5 text-left sm:p-6"
                style={{ "--i": i } as CSSProperties}
              >
                <span className="glossy-icon mb-4 grid h-11 w-11 place-items-center rounded-xl">
                  <Icon className="h-5 w-5 text-white" />
                </span>
                <p className="font-semibold text-white sm:text-lg">{t(`stack.${key}.title`)}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {t(`stack.${key}.desc`)}
                </p>
              </li>
            ))}
          </ul>

          {/* Connectors from both card rows into the chip */}
          <svg
            viewBox="0 0 80 100"
            preserveAspectRatio="none"
            className="hidden h-[70%] w-full lg:block"
            aria-hidden="true"
          >
            {["M0,25 C40,25 36,50 80,50", "M0,75 C40,75 36,50 80,50"].map((d) => (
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

          <Processor className="proc-enter mx-auto w-[min(92vw,30rem)]" />
        </div>
      </div>
    </section>
  );
}
