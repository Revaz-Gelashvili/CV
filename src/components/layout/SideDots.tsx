import { useTranslation } from "react-i18next";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";

const SECTIONS = [
  { id: "top", label: "header.name" },
  { id: "stack", label: "stack.title" },
  { id: "projects", label: "header.link2" },
  { id: "skills", label: "header.link1" },
  { id: "about", label: "header.link4" },
  { id: "education", label: "education.eyebrow" },
  { id: "contact", label: "header.link3" },
] as const;
const IDS = SECTIONS.map((s) => s.id);

/** Vertical section indicator on the right edge (large screens). */
export function SideDots() {
  const { t } = useTranslation();
  const active = useActiveSection(IDS) ?? "top";

  return (
    <nav
      aria-label="Sections"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 xl:block"
    >
      <ul className="flex flex-col gap-3">
        {SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-label={t(s.label)}
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center justify-end gap-3"
              >
                <span className="pointer-events-none translate-x-1 font-mono text-[0.7rem] whitespace-nowrap text-white/0 transition-all group-hover:translate-x-0 group-hover:text-white/60">
                  {t(s.label)}
                </span>
                <span
                  className={cn(
                    "block rounded-full transition-all duration-300",
                    isActive
                      ? "h-2.5 w-2.5 bg-teal shadow-[0_0_12px_rgba(45,226,195,0.8)]"
                      : "h-1.5 w-1.5 bg-white/30 group-hover:bg-white/70",
                  )}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
