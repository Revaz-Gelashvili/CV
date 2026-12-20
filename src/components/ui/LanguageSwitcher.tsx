import { useTranslation } from "react-i18next";
import { LANGUAGE_LABELS, LANGUAGES } from "@/i18n/config";
import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/cn";
import { originOf, withWave } from "@/lib/wave";

/** Segmented EN / RU / KA control. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();

  return (
    <div
      role="radiogroup"
      aria-label={t("palette.language")}
      className={cn(
        "relative inline-flex h-10 items-center rounded-xl border border-white/10 bg-white/[0.03] p-1",
        className,
      )}
    >
      {LANGUAGES.map((lng) => {
        const active = lng === language;
        return (
          <button
            key={lng}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={LANGUAGE_LABELS[lng]}
            title={LANGUAGE_LABELS[lng]}
            onClick={(e) => {
              if (!active) withWave(() => setLanguage(lng), originOf(e.currentTarget));
            }}
            className={cn(
              "h-8 min-w-9 rounded-lg px-2 font-mono text-xs font-semibold tracking-wider uppercase transition-colors",
              active
                ? "bg-gradient-to-r from-lavender to-violet text-plum shadow-[0_0_16px_rgba(161,53,255,0.45)]"
                : "text-white/60 hover:text-white",
            )}
          >
            {lng}
          </button>
        );
      })}
    </div>
  );
}
