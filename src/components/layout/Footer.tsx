import { useTranslation } from "react-i18next";
import { profile } from "@/data/profile";
import { ArrowUp, Zap } from "@/components/ui/Icons";
import { PERF_MODES } from "@/lib/performance";
import { usePerformance } from "@/perf/context";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const { mode, tier, setMode } = usePerformance();
  const nextMode = PERF_MODES[(PERF_MODES.indexOf(mode) + 1) % PERF_MODES.length] ?? "auto";

  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 py-8 text-sm text-white/45 sm:px-8 md:flex-row md:justify-between">
        <p>
          © {year} {t("header.name")}
        </p>
        <p className="font-mono text-xs">
          <a
            href={`${profile.github}/CV`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-lavender"
          >
            {"</>"} {t("footer.built")}
          </a>
        </p>
        <button
          type="button"
          onClick={() => setMode(nextMode)}
          title={`${t("perf.label")}: ${t(`perf.${nextMode}`)}`}
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5 font-mono text-xs transition-colors hover:border-lavender/60 hover:text-lavender"
        >
          <Zap className="h-3.5 w-3.5" />
          {t("perf.label")}: {mode === "auto" ? `${t("perf.auto")} · ` : ""}
          {t(`perf.${tier}`)}
        </button>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 transition-colors hover:text-lavender"
        >
          {t("footer.top")}
          <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
