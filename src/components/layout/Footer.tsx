import { useTranslation } from "react-i18next";
import { profile } from "@/data/profile";
import { ArrowUp } from "@/components/ui/Icons";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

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
