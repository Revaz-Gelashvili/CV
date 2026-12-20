import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import { navLinks } from "@/data/navigation";
import { socials } from "@/data/profile";
import { LANGUAGE_LABELS, LANGUAGES } from "@/i18n/config";
import { useLanguage } from "@/i18n/useLanguage";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn } from "@/lib/cn";
import { Globe, Hash, Moon, Search, Sun, Zap } from "@/components/ui/Icons";
import { withWave } from "@/lib/wave";
import { applyTheme, useTheme } from "@/theme/theme";
import { PERF_MODES } from "@/lib/performance";
import { usePerformance } from "@/perf/context";
import { BrandIcon } from "@/components/ui/BrandIcon";

interface Command {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  const perf = usePerformance();
  const theme = useTheme();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const listId = useId();
  useScrollLock(open);

  const commands = useMemo<Command[]>(() => {
    const scrollTo = (id: string) => () =>
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    return [
      ...navLinks.map((l) => ({
        id: `nav-${l.id}`,
        group: t("palette.navigation"),
        label: t(l.label),
        hint: `#${l.id}`,
        icon: <Hash className="h-4 w-4" />,
        run: scrollTo(l.id),
      })),
      ...LANGUAGES.map((lng) => ({
        id: `lang-${lng}`,
        group: t("palette.language"),
        label: LANGUAGE_LABELS[lng],
        hint: lng === language ? "✓" : lng.toUpperCase(),
        icon: <Globe className="h-4 w-4" />,
        run: () => withWave(() => setLanguage(lng)),
      })),
      ...(["dark", "light"] as const).map((th) => ({
        id: `theme-${th}`,
        group: t("theme.label"),
        label: t(th === "light" ? "theme.toLight" : "theme.toDark"),
        hint: th === theme ? "✓" : undefined,
        icon: th === "light" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        run: () => withWave(() => applyTheme(th)),
      })),
      ...PERF_MODES.map((m) => ({
        id: `perf-${m}`,
        group: t("palette.motion"),
        label: m === "auto" ? `${t("perf.auto")} · ${t(`perf.${perf.detected}`)}` : t(`perf.${m}`),
        hint: m === perf.mode ? "✓" : undefined,
        icon: <Zap className="h-4 w-4" />,
        run: () => perf.setMode(m),
      })),
      ...socials.map((s) => ({
        id: `link-${s.name}`,
        group: t("palette.links"),
        label: s.name,
        hint: s.handle,
        icon: <BrandIcon name={s.icon} className="h-4 w-4" />,
        run: () => window.open(s.href, "_blank", "noopener,noreferrer"),
      })),
    ];
  }, [t, language, setLanguage, perf, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      [c.label, c.group, c.hint ?? ""].some((s) => s.toLowerCase().includes(q)),
    );
  }, [commands, query]);

  // Reset state on open; restore focus on close.
  useEffect(() => {
    if (open) {
      restoreFocus.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      restoreFocus.current?.focus?.();
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${index}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [index]);

  if (!open) return null;

  const execute = (cmd: Command | undefined) => {
    if (!cmd) return;
    onClose();
    // Let the dialog unmount (and scroll lock release) before scrolling.
    requestAnimationFrame(cmd.run);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(filtered[index]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the dialog
    }
  };

  let lastGroup = "";

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("palette.open")}
        onKeyDown={onKeyDown}
        className="glass palette-panel relative w-full max-w-xl overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgba(161,53,255,0.45)]"
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4">
          <Search className="h-5 w-5 shrink-0 text-white/40" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("palette.placeholder")}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={filtered[index] ? `${listId}-${filtered[index].id}` : undefined}
            aria-autocomplete="list"
            className="h-14 w-full bg-transparent text-base text-white placeholder:text-white/35 focus:outline-none"
          />
          <kbd className="rounded-md border border-white/10 px-1.5 py-0.5 font-mono text-[0.7rem] text-white/40">
            Esc
          </kbd>
        </div>

        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          className="max-h-[min(60vh,24rem)] overflow-y-auto p-2"
        >
          {filtered.length === 0 && (
            <li className="px-3 py-8 text-center text-sm text-white/45">{t("palette.empty")}</li>
          )}
          {filtered.map((cmd, i) => {
            const showGroup = cmd.group !== lastGroup;
            lastGroup = cmd.group;
            return (
              <li key={cmd.id} role="presentation">
                {showGroup && (
                  <div className="px-3 pt-3 pb-1.5 font-mono text-[0.68rem] tracking-[0.16em] text-white/35 uppercase">
                    {cmd.group}
                  </div>
                )}
                <div
                  id={`${listId}-${cmd.id}`}
                  role="option"
                  aria-selected={i === index}
                  data-index={i}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => execute(cmd)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                    i === index ? "bg-white/[0.07] text-white" : "text-white/70",
                  )}
                >
                  <span className={cn(i === index ? "text-lavender" : "text-white/40")}>
                    {cmd.icon}
                  </span>
                  <span className="flex-1 truncate">{cmd.label}</span>
                  {cmd.hint && <span className="font-mono text-xs text-white/35">{cmd.hint}</span>}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] px-4 py-2.5 font-mono text-[0.7rem] text-white/35">
          <span>↑↓ · ↵</span>
          <span>
            <kbd>Ctrl/⌘ K</kbd> {t("palette.hint")}
          </span>
        </div>
      </div>
    </div>
  );
}
