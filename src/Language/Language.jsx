import { useEffect } from "react";
import { useLanguage } from "./LanguageContext";

const languages = ["en", "ru", "ka"];
const labels = { en: "English", ru: "Русский", ka: "ქართული" };

export default function LanguageSwitcher({ className = "" }) {
  const { language, changeLanguage } = useLanguage();

  useEffect(() => {
    languages.forEach((lng) => document.body.classList.remove(lng));
    document.body.classList.add(language);
    document.documentElement.lang = language;
  }, [language]);

  const next = languages[(languages.indexOf(language) + 1) % languages.length];

  return (
    <button
      type="button"
      onClick={() => changeLanguage(next)}
      aria-label={`${labels[language]} → ${labels[next]}`}
      title={labels[next]}
      className={`inline-flex h-11 min-w-11 items-center justify-center rounded-xl border border-white/25 px-3 text-sm font-semibold tracking-wider text-white transition-colors hover:border-lavender hover:text-lavender sm:text-base ${className}`}
    >
      {language.toUpperCase()}
    </button>
  );
}
