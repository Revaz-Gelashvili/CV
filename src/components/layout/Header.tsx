import { useTranslation } from "react-i18next";
import Avatar from "@/assets/images/avatar.webp";
import { navLinks } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/cn";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Command, MenuIcon } from "@/components/ui/Icons";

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

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-300",
        "border-b backdrop-blur-xl backdrop-saturate-150",
        scrolled
          ? "border-white/[0.06] bg-ink/80 shadow-[0_12px_32px_-12px_rgba(82,0,66,0.45)]"
          : "border-transparent bg-ink/40",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 md:h-[4.5rem]"
      >
        <a href="#top" className="group flex min-w-0 items-center gap-3">
          <img
            src={Avatar}
            alt=""
            width="44"
            height="44"
            className="h-10 w-10 shrink-0 rounded-full ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105 md:h-11 md:w-11"
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-semibold text-lavender">{t("header.name")}</span>
            <span className="hidden truncate font-mono text-[0.7rem] tracking-wider text-white/50 sm:block">
              {t("header.position")}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "block rounded-xl px-3.5 py-2 text-sm font-medium transition-colors lg:px-4",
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
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <button
            type="button"
            onClick={onMenuToggle}
            aria-label={t("header.menu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white md:hidden"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </nav>
    </header>
  );
}
