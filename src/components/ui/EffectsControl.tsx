import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { PERF_MODES, type PerfMode, type PerfTier } from "@/lib/performance";
import { usePerformance } from "@/perf/context";
import { cn } from "@/lib/cn";
import { markSeen, readSeen } from "@/lib/effectsSeen";

const BARS: Record<PerfTier, number> = { low: 1, medium: 2, high: 3 };

/** Signal-style bars showing the effects level (1–3 filled). */
export function QualityBars({ tier, className }: { tier: PerfTier; className?: string }) {
  const filled = BARS[tier];
  return (
    <svg viewBox="0 0 18 16" aria-hidden="true" className={cn("quality-bars", className)}>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={1 + i * 6}
          y={10 - i * 4}
          width="4"
          height={6 + i * 4}
          rx="1.2"
          className={i < filled ? "quality-bar-on" : "quality-bar-off"}
        />
      ))}
    </svg>
  );
}

/** Label for a mode; "Auto" also names the tier it picked. */
function useModeLabel() {
  const { t } = useTranslation();
  const { detected } = usePerformance();
  return (m: PerfMode) =>
    m === "auto" ? `${t("perf.auto")} · ${t(`perf.${detected}`)}` : t(`perf.${m}`);
}

/** The four modes as a radio group; `compact` lays them out as a segmented bar. */
function ModeOptions({
  compact,
  onPick,
  autoFocus,
}: {
  compact?: boolean;
  onPick?: () => void;
  autoFocus?: boolean;
}) {
  const { t } = useTranslation();
  const { mode, detected, setMode } = usePerformance();
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoFocus) groupRef.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
  }, [autoFocus]);

  // Arrow keys move the choice, as in a native radio group.
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : 0;
    if (!step) return;
    e.preventDefault();
    const next =
      PERF_MODES[(PERF_MODES.indexOf(mode) + step + PERF_MODES.length) % PERF_MODES.length]!;
    setMode(next);
    requestAnimationFrame(() =>
      groupRef.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus(),
    );
  };

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={t("perf.title")}
      onKeyDown={onKeyDown}
      className={compact ? "effects-segments grid grid-cols-4 gap-1 rounded-xl p-1" : "space-y-1"}
    >
      {PERF_MODES.map((m) => {
        const checked = m === mode;
        const tier = m === "auto" ? detected : m;
        return (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => {
              setMode(m);
              onPick?.();
            }}
            className={cn(
              "effects-option transition-colors",
              compact
                ? "flex flex-col items-center gap-1.5 rounded-lg px-1 py-2.5 text-[0.72rem] font-semibold"
                : "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left",
              checked && "is-checked",
            )}
          >
            <QualityBars
              tier={tier}
              className={compact ? "h-3.5 w-4" : "h-4 w-[1.1rem] shrink-0"}
            />
            {compact ? (
              <span className="truncate">{t(`perf.${m}`)}</span>
            ) : (
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-white">{t(`perf.${m}`)}</span>
                <span className="block text-xs text-white/50">{t(`perf.desc.${m}`)}</span>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Header button (tablet/desktop): quality bars of the current level, a pulse
 * until the visitor has opened it once, and a popover with the four modes.
 */
export function EffectsMenu({ className }: { className?: string }) {
  const { t } = useTranslation();
  const { tier, mode } = usePerformance();
  const label = useModeLabel();
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(readSeen);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = () => {
    setOpen((v) => !v);
    if (!seen) {
      setSeen(true);
      markSeen();
    }
  };

  return (
    <div ref={wrapRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${t("perf.title")}: ${label(mode)}`}
        title={`${t("perf.title")}: ${label(mode)}`}
        className={cn(
          "effects-button relative inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-white/80 transition-colors hover:text-white",
          !seen && "is-new",
          open && "is-open",
        )}
      >
        <QualityBars tier={tier} className="h-4 w-[1.1rem]" />
        <span className="hidden font-mono text-xs xl:inline">{t("perf.label")}</span>
        {mode === "auto" && (
          <span className="font-mono text-[0.6rem] font-bold text-white/45" aria-hidden="true">
            A
          </span>
        )}
      </button>

      <div
        id={panelId}
        role="dialog"
        aria-label={t("perf.title")}
        hidden={!open}
        className="effects-popover palette-panel absolute top-full right-0 mt-3 w-72 rounded-2xl border border-white/10 p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]"
      >
        <div className="px-3 pt-2 pb-3">
          <p className="text-sm font-semibold text-white">{t("perf.title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-white/50">{t("perf.hint")}</p>
        </div>
        {open && <ModeOptions autoFocus onPick={() => setOpen(false)} />}
      </div>
    </div>
  );
}

/** Prominent card for the phone menu: title, hint and a segmented choice. */
export function EffectsPanel({ className }: { className?: string }) {
  const { t } = useTranslation();
  const { tier, mode } = usePerformance();
  const label = useModeLabel();

  useEffect(markSeen, []);

  return (
    <section className={cn("effects-panel rounded-2xl p-4", className)}>
      <div className="mb-3 flex items-start gap-3">
        <span className="glossy-icon grid h-10 w-10 shrink-0 place-items-center rounded-xl">
          <QualityBars tier={tier} className="h-4 w-[1.1rem] text-white" />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-white">{t("perf.title")}</h2>
          <p className="text-xs leading-relaxed text-white/55">
            {t("perf.now")}: <span className="text-lavender">{label(mode)}</span>
          </p>
        </div>
      </div>
      <ModeOptions compact />
      <p className="mt-3 text-xs leading-relaxed text-white/50">{t("perf.hint")}</p>
    </section>
  );
}
