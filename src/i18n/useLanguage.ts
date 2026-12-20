import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { isLanguage, LANGUAGES, storeLanguage, type Language } from "./config";

export function useLanguage() {
  const { i18n } = useTranslation();
  const language: Language = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : "en";

  const setLanguage = useCallback(
    (lng: Language) => {
      storeLanguage(lng);
      void i18n.changeLanguage(lng);
    },
    [i18n],
  );

  const cycleLanguage = useCallback(() => {
    const next = LANGUAGES[(LANGUAGES.indexOf(language) + 1) % LANGUAGES.length] ?? "en";
    setLanguage(next);
  }, [language, setLanguage]);

  return { language, setLanguage, cycleLanguage };
}
