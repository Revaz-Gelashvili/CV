import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { skills, tools } from "@/data/skills";
import { brandColor } from "@/data/brands";
import { useInView } from "@/hooks/useInView";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/cn";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ROTATE = [-14, 9, -6, 12, 7, -10, 13, -8];
const DEPTH = [60, -40, 90, -20, 30, 110, -60, 50];

/**
 * Pull each tile toward the centre of the grid (in % of its own size), so at
 * progress 0 the tiles sit in a loose, rotated pile and spread into the grid
 * as the section scrolls in. Separate offsets for the 2- and 4-column layouts.
 */
function pileOffsets(i: number) {
  const cl = i % 4;
  const rl = Math.floor(i / 4);
  const cs = i % 2;
  const rs = Math.floor(i / 2);
  return {
    "--sxl": `${(1.5 - cl) * 62}%`,
    "--syl": `${(0.5 - rl) * 52}%`,
    "--sxs": `${(0.5 - cs) * 58}%`,
    "--sys": `${(1.5 - rs) * 62}%`,
    "--sr": `${ROTATE[i % ROTATE.length]}deg`,
    "--sz": `${DEPTH[i % DEPTH.length]}px`,
  };
}

/**
 * Glossy skill tiles that assemble from a scattered 3D pile into a grid as
 * the section scrolls in, then idle with a gentle float. Static on low tier.
 */
export function Skills() {
  const { t } = useTranslation();
  const stageRef = useScrollProgress<HTMLDivElement>({ start: 0.95, end: 0.4 });
  const { ref, inView } = useInView<HTMLUListElement>({ threshold: 0.3 });
  const toolsView = useInView<HTMLUListElement>({ threshold: 0.3 });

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
        <div ref={stageRef} className="skills-stage">
          <ul
            ref={ref}
            className={cn(
              "skills-plane grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4",
              inView && "is-visible",
            )}
          >
            {skills.map((s, i) => (
              <li
                key={s.name}
                className="skill-tile"
                style={
                  {
                    "--i": i,
                    "--brand": brandColor(s.icon),
                    "--level": s.level / 100,
                    ...pileOffsets(i),
                  } as CSSProperties
                }
              >
                <div className="skill-float group h-full rounded-2xl p-4 sm:p-5">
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
                </div>
              </li>
            ))}
          </ul>
        </div>

        <h3 className="eyebrow mt-20 mb-6 text-center">{t("skills.tools")}</h3>
        <ul
          ref={toolsView.ref}
          className={cn(
            "tool-list flex flex-wrap justify-center gap-2.5 sm:gap-3",
            toolsView.inView && "is-visible",
          )}
        >
          {tools.map((tool, i) => (
            <li
              key={tool.name}
              className="tool-chip flex items-center gap-2.5 rounded-full py-2 pr-4 pl-2.5 text-sm font-medium text-white/85"
              style={{ "--i": i, "--brand": brandColor(tool.icon) } as CSSProperties}
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/[0.06]">
                <BrandIcon name={tool.icon} colored className="h-4 w-4" />
              </span>
              {tool.name}
              {tool.learning && (
                <span className="rounded-full border border-teal/30 px-2 py-0.5 font-mono text-[0.62rem] tracking-wide text-teal/90 uppercase">
                  {t("skills.learning")}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
