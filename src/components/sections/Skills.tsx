import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { skills } from "@/data/skills";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";
import { trackSpotlight } from "@/lib/spotlight";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  const { t } = useTranslation();
  const { ref, inView } = useInView<HTMLUListElement>({ threshold: 0.2 });

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrow={t("header.link1")}
          title={t("skills.title")}
          subtitle={t("skills.subtitle")}
        />
        <ul ref={ref} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {skills.map((s, i) => (
            <li
              key={s.name}
              onPointerMove={trackSpotlight}
              className={cn(
                "spotlight glass group rounded-2xl p-4 transition-all duration-700 sm:p-6",
                inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04] ring-1 ring-white/[0.06] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 sm:h-14 sm:w-14">
                  <img
                    src={s.icon}
                    alt=""
                    className="h-7 w-7 object-contain sm:h-9 sm:w-9"
                    width="36"
                    height="36"
                  />
                </span>
                <span className="font-mono text-xl font-bold text-white/85 tabular-nums sm:text-2xl">
                  {s.level}
                  <span className="text-sm text-white/40">%</span>
                </span>
              </div>
              <p className="mt-4 truncate text-base font-semibold text-white sm:mt-5 sm:text-lg">
                {s.name}
              </p>
              <div
                role="progressbar"
                aria-label={s.name}
                aria-valuenow={s.level}
                aria-valuemin={0}
                aria-valuemax={100}
                className={cn("skill-bar mt-3", inView && "is-visible")}
                style={
                  { "--level": s.level / 100, "--delay": `${200 + i * 80}ms` } as CSSProperties
                }
              >
                <span />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
