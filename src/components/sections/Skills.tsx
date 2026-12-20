import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { skills } from "@/data/skills";
import { brandColor } from "@/data/brands";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Glossy skill tiles laid out on a tilted 3D plane that straightens out
 * as it scrolls into view (flat on low-power devices).
 */
export function Skills() {
  const { t } = useTranslation();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="skills" aria-labelledby="skills-title" className="overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="skills-title"
          index="03"
          eyebrow={t("header.link1")}
          title={t("skills.title")}
          subtitle={t("skills.subtitle")}
        />
        <div ref={ref} className={cn("skills-stage", inView && "is-visible")}>
          <ul className="skills-plane grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {skills.map((s, i) => (
              <li
                key={s.name}
                className="skill-tile group rounded-2xl p-4 sm:p-5"
                style={
                  {
                    "--i": i,
                    "--brand": brandColor(s.icon),
                    "--level": s.level / 100,
                  } as CSSProperties
                }
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="skill-icon grid h-12 w-12 place-items-center rounded-xl sm:h-14 sm:w-14">
                    <BrandIcon name={s.icon} className="h-6 w-6 text-white sm:h-7 sm:w-7" />
                  </span>
                  <span className="font-mono text-lg font-semibold text-white/90 tabular-nums sm:text-xl">
                    {s.level}
                    <span className="text-xs text-white/40">%</span>
                  </span>
                </div>
                <p className="mt-4 truncate font-semibold text-white sm:text-lg">{s.name}</p>
                <div
                  role="progressbar"
                  aria-label={s.name}
                  aria-valuenow={s.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="skill-meter mt-3"
                >
                  <span />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
