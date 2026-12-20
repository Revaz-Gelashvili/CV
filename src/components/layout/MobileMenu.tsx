import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { navLinks } from "@/data/navigation";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn } from "@/lib/cn";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { EffectsPanel } from "@/components/ui/EffectsControl";
import { CloseIcon, Command } from "@/components/ui/Icons";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onOpenPalette: () => void;
}

export function MobileMenu({ open, onClose, onOpenPalette }: MobileMenuProps) {
  const { t } = useTranslation();
  const closeRef = useRef<HTMLButtonElement>(null);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = (e: MediaQueryListEvent) => e.matches && onClose();
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, onClose]);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t("header.menu")}
        inert={!open}
        className={cn(
          "fixed top-0 right-0 z-[70] flex h-dvh w-[min(22rem,88vw)] flex-col md:hidden",
          "menu-panel border-l border-white/[0.06]",
          "pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] shadow-[0_0_40px_rgba(229,0,182,0.18)]",
          "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <span className="eyebrow">{t("header.position")}</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t("header.close")}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-white"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pt-6">
          <ol>
            {navLinks.map((link, i) => (
              <li
                key={link.id}
                className={cn(
                  "transition-all duration-500",
                  open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0",
                )}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              >
                <a
                  href={`#${link.id}`}
                  onClick={onClose}
                  className="group flex items-baseline gap-4 border-b border-white/[0.06] py-4 text-3xl font-semibold text-white"
                >
                  <span className="font-mono text-xs text-white/35">0{i + 1}</span>
                  <span className="transition-colors group-hover:text-lavender">
                    {t(link.label)}
                  </span>
                </a>
              </li>
            ))}
          </ol>

          {/* Mounted only while open, so the panel animates in each time */}
          {open && <EffectsPanel className="effects-panel-enter mt-8" />}

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenPalette();
            }}
            className="mt-4 flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-white/70"
          >
            <Command className="h-4 w-4" />
            {t("header.commands")}
          </button>
        </nav>

        <div className="space-y-5 px-6 pb-8">
          <LanguageSwitcher />
          <SocialLinks size="sm" />
        </div>
      </aside>
    </>
  );
}
