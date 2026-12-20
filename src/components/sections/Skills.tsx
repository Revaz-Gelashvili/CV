import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";
import { useTranslation } from "react-i18next";
import { skills, tools, type Skill } from "@/data/skills";
import { brandColor } from "@/data/brands";
import { useInView } from "@/hooks/useInView";
import { usePerformance } from "@/perf/context";
import { cn } from "@/lib/cn";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SkillDialog } from "@/components/ui/SkillDialog";

const STEP = 360 / skills.length;

/**
 * Skills orbit: once the section scrolls into view, the tiles fly out of the
 * centre onto a ring (a fixed-length transition, not scroll-scrubbed) and
 * then slowly circle a core labelled "My skills". Clicking a
 * tile grows it into a panel with a note on the technology. The orbit pauses
 * while a tile is hovered or focused; on the low tier it stands still.
 */
export function Skills() {
  const { t } = useTranslation();
  const pauseRef = usePauseOffscreen<HTMLElement>();
  const { tier } = usePerformance();
  const orbit = useInView<HTMLDivElement>({ threshold: 0.3 });
  const active = orbit.inView || tier === "low";
  const toolsView = useInView<HTMLUListElement>({ threshold: 0.3 });
  const [open, setOpen] = useState<{ skill: Skill; origin: HTMLElement } | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  // Give focus back to the tile after the panel closes (once it is visible again).
  useEffect(() => {
    if (open) returnFocus.current = open.origin;
    else if (returnFocus.current) {
      returnFocus.current.focus({ preventScroll: true });
      returnFocus.current = null;
    }
  }, [open]);

  return (
    <section
      ref={pauseRef}
      id="skills"
      aria-labelledby="skills-title"
      className="overflow-hidden py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="reveal-heading mx-auto mb-6 max-w-3xl text-center md:mb-10">
          <p className="eyebrow mb-4">
            <span className="text-white/40">03 /</span> {t("header.link1")}
          </p>
          <p className="reveal-sub text-base text-neutral-400 sm:text-lg">{t("skills.subtitle")}</p>
        </Reveal>

        <div ref={orbit.ref} className={cn("orbit", active && "is-active", open && "is-paused")}>
          <div aria-hidden="true" className="orbit-track" />
          <div className="orbit-core">
            <h2 id="skills-title" className="orbit-title">
              {t("skills.title")}
            </h2>
            <p className="orbit-hint">{t("skills.hint")}</p>
          </div>
          <ul className="orbit-ring">
            {skills.map((s, i) => (
              <li
                key={s.name}
                className="orbit-slot"
                style={
                  {
                    "--a": `${i * STEP - 90}deg`,
                    "--i": i,
                    "--brand": brandColor(s.icon),
                    "--level": s.level / 100,
                  } as CSSProperties
                }
              >
                <div className="orbit-counter">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`${s.name}, ${s.level}%`}
                    onClick={(e) => setOpen({ skill: s, origin: e.currentTarget })}
                    className={cn("orbit-tile", open?.skill === s && "is-source")}
                  >
                    <span className="flex items-start justify-between gap-1">
                      <span className="skill-icon grid h-8 w-8 place-items-center rounded-lg sm:h-11 sm:w-11 sm:rounded-xl">
                        <BrandIcon name={s.icon} className="h-4 w-4 text-white sm:h-6 sm:w-6" />
                      </span>
                      <span className="font-mono text-[0.7rem] font-semibold text-white/90 tabular-nums sm:text-base">
                        {s.level}
                        <span className="text-white/40">%</span>
                      </span>
                    </span>
                    <span className="mt-1.5 block truncate text-left text-[0.7rem] font-semibold text-white sm:mt-3 sm:text-base">
                      <span className="sm:hidden">{s.short ?? s.name}</span>
                      <span className="hidden sm:inline">{s.name}</span>
                    </span>
                    <span className="skill-meter mt-2.5 hidden sm:block" aria-hidden="true">
                      <span />
                    </span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <h3 className="eyebrow mt-16 mb-6 text-center">{t("skills.tools")}</h3>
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
      {open && (
        <SkillDialog skill={open.skill} origin={open.origin} onClose={() => setOpen(null)} />
      )}
    </section>
  );
}
