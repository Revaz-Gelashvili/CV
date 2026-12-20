import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import type { Skill } from "@/data/skills";
import { projects } from "@/data/projects";
import { brandColor } from "@/data/brands";
import { usePerformance } from "@/perf/context";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn } from "@/lib/cn";
import { BrandIcon } from "./BrandIcon";
import { CloseIcon } from "./Icons";

const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

/** Project tags that count as the same technology as a skill. */
const ALIASES: Partial<Record<string, readonly string[]>> = {
  HTML5: ["HTML"],
  Sass: ["SCSS", "Sass"],
};

function usedIn(skill: Skill) {
  const names = [skill.name, ...(ALIASES[skill.name] ?? [])];
  return projects.filter((p) => p.tags.some((tag) => names.includes(tag)));
}

/** Keyframes that grow the panel out of the tile's box (FLIP). */
function growFrom(origin: HTMLElement, panel: HTMLElement): Keyframe[] {
  const a = origin.getBoundingClientRect();
  const b = panel.getBoundingClientRect();
  const dx = a.left + a.width / 2 - (b.left + b.width / 2);
  const dy = a.top + a.height / 2 - (b.top + b.height / 2);
  return [
    {
      transform: `translate(${dx}px, ${dy}px) scale(${a.width / b.width}, ${a.height / b.height})`,
      opacity: 0.5,
    },
    { transform: "none", opacity: 1 },
  ];
}

interface Props {
  skill: Skill;
  /**
   * The tile that was clicked: the panel grows out of it and shrinks back
   * into it. The parent returns focus to it once it is visible again.
   */
  origin: HTMLElement;
  onClose: () => void;
}

/** Modal panel with a short note on a technology, opened from an orbit tile. */
export function SkillDialog({ skill, origin, onClose }: Props) {
  const { t } = useTranslation();
  const { tier } = usePerformance();
  const animate = tier !== "low";
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const [shown, setShown] = useState(false);
  const projectsUsing = usedIn(skill);
  const key = `skills.items.${skill.icon}` as const;

  useScrollLock(true);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    closeRef.current?.focus({ preventScroll: true });
    const frame = requestAnimationFrame(() => setShown(true));
    if (animate && panel) {
      panel.animate(growFrom(origin, panel), { duration: 560, easing: EASE });
      backdropRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 400,
        easing: "ease-out",
      });
    }
    return () => cancelAnimationFrame(frame);
  }, [animate, origin]);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const finish = () => onClose();
    const panel = panelRef.current;
    if (!animate || !panel) return finish();
    const shrink = panel.animate(growFrom(origin, panel).reverse(), {
      duration: 420,
      easing: EASE,
      fill: "forwards",
    });
    backdropRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 420,
      fill: "forwards",
    });
    shrink.onfinish = finish;
  }, [animate, onClose, origin]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // Keep focus inside the dialog.
      if (e.key === "Tab" && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll<HTMLElement>("button, a[href]")];
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || !panelRef.current.contains(active))) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && (active === last || !panelRef.current.contains(active))) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return createPortal(
    <div className="fixed inset-0 z-[70] grid place-items-center p-4">
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="skill-backdrop absolute inset-0"
        onClick={close}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="skill-dialog-title"
        className={cn(
          "skill-panel relative max-h-[85svh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 sm:p-8",
          shown && "is-visible",
        )}
        style={{ "--brand": brandColor(skill.icon), "--level": skill.level / 100 } as CSSProperties}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label={t("skills.dialog.close")}
          className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-white/30 hover:text-white"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <div className="skill-panel-body">
          <div className="flex items-center gap-4 pr-10">
            <span className="skill-icon grid h-16 w-16 shrink-0 place-items-center rounded-2xl">
              <BrandIcon name={skill.icon} className="h-8 w-8 text-white" />
            </span>
            <div>
              <h3 id="skill-dialog-title" className="text-2xl font-bold text-white sm:text-3xl">
                {skill.name}
              </h3>
              <p className="mt-1 font-mono text-sm text-white/55">
                {t("skills.dialog.level")} · {skill.level}%
              </p>
            </div>
          </div>

          <div className="skill-meter mt-6" aria-hidden="true">
            <span />
          </div>

          <h4 className="eyebrow mt-7 mb-2">{t("skills.dialog.about")}</h4>
          <p className="text-base leading-relaxed text-white/75">{t(`${key}.about`)}</p>

          <h4 className="eyebrow mt-7 mb-3">{t("skills.dialog.note")}</h4>
          <blockquote className="skill-note rounded-2xl p-4 text-base leading-relaxed text-white/90">
            {t(`${key}.note`)}
          </blockquote>

          {projectsUsing.length > 0 && (
            <>
              <h4 className="eyebrow mt-7 mb-3">{t("skills.dialog.usedIn")}</h4>
              <ul className="flex flex-wrap gap-2">
                {projectsUsing.map((p) => (
                  <li key={p.id}>
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-white/80 transition-colors hover:border-white/30 hover:text-white"
                    >
                      {t(`projects.${p.id}.title`)}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
