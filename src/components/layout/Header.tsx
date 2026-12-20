import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { navLinks } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/cn";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Command, MenuIcon } from "@/components/ui/Icons";
import { Monogram } from "@/components/ui/Monogram";
import { EffectsMenu } from "@/components/ui/EffectsControl";
import { markSeen, readSeen } from "@/lib/effectsSeen";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface HeaderProps {
  menuOpen: boolean;
  onMenuToggle: () => void;
  onOpenPalette: () => void;
}

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent);
const SECTION_IDS = navLinks.map((l) => l.id);

export function Header({ menuOpen, onMenuToggle, onOpenPalette }: HeaderProps) {
  const { t } = useTranslation();
  const active = useActiveSection(SECTION_IDS);
  const scrolled = useScrolled();
  // Phones: a dot on the menu button until the menu (with the effects
  // setting) has been opened once.
  const [fxSeen, setFxSeen] = useState(readSeen);
  useEffect(() => {
    if (menuOpen && !fxSeen) {
      markSeen();
      setFxSeen(true);
    }
  }, [menuOpen, fxSeen]);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-5">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 rounded-2xl border px-3 sm:px-4 md:h-16",
          "backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow,border-color] duration-300",
          scrolled
            ? "header-scrolled border-white/10 shadow-[0_18px_40px_-18px_rgba(99,102,241,0.55)]"
            : "border-white/[0.07] bg-white/[0.03]",
        )}
      >
        <a href="#top" className="group flex min-w-0 items-center gap-3">
          <Monogram className="h-9 w-9 text-xs ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105 md:h-10 md:w-10" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-semibold text-lavender">{t("header.name")}</span>
            <span className="hidden truncate font-mono text-[0.7rem] tracking-wider text-white/50 sm:block">
              {t("header.position")}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "block rounded-full px-3.5 py-2 text-sm font-medium transition-colors lg:px-4",
                    isActive ? "bg-white/[0.08] text-lavender" : "text-white/70 hover:text-white",
                  )}
                >
                  {t(link.label)}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label={t("palette.open")}
            title={t("palette.open")}
            className="hidden h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-white/60 transition-colors hover:border-lavender/60 hover:text-white lg:inline-flex"
          >
            <Command className="h-4 w-4" />
            <kbd className="font-mono text-xs">{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <EffectsMenu className="hidden md:block" />
          <ThemeToggle />
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <a
            href="#contact"
            className="hidden h-10 items-center rounded-xl bg-white px-4 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5 xl:inline-flex"
          >
            {t("header.link3")}
          </a>
          <button
            type="button"
            onClick={onMenuToggle}
            aria-label={t("header.menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white md:hidden"
          >
            <MenuIcon className="h-6 w-6" />
            {!fxSeen && <span aria-hidden="true" className="menu-new-dot" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
