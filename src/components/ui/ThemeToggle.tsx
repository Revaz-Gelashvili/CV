import { useTranslation } from "react-i18next";
import { cn } from "@/lib/cn";
import { originOf, withWave } from "@/lib/wave";
import { applyTheme, useTheme } from "@/theme/theme";
import { Moon, Sun } from "./Icons";

/** Light / dark switch; the new theme spreads from the button as a wave. */
export function ThemeToggle({ className }: { className?: string }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  const label = t(next === "light" ? "theme.toLight" : "theme.toDark");

  return (
    <button
      type="button"
      onClick={(e) => withWave(() => applyTheme(next), originOf(e.currentTarget))}
      aria-label={label}
      title={label}
      className={cn(
        "theme-toggle relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-lavender/60 hover:text-white",
        className,
      )}
    >
      <Sun className="theme-icon-sun h-[1.15rem] w-[1.15rem]" />
      <Moon className="theme-icon-moon absolute h-[1.15rem] w-[1.15rem]" />
    </button>
  );
}
