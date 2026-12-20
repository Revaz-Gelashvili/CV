import en from "./locales/en.json";
import ru from "./locales/ru.json";
import ka from "./locales/ka.json";

export const LANGUAGES = ["en", "ru", "ka"] as const;
export type Language = (typeof LANGUAGES)[number];

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "English",
  ru: "Русский",
  ka: "ქართული",
};

/** BCP-47 locales used for date/time formatting. */
export const LANGUAGE_LOCALES: Record<Language, string> = {
  en: "en-US",
  ru: "ru-RU",
  ka: "ka-GE",
};

export const resources = {
  en: { translation: en },
  ru: { translation: ru },
  ka: { translation: ka },
} as const;

export const STORAGE_KEY = "cv-language";

export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && (LANGUAGES as readonly string[]).includes(value);
}

/** Remembers a language the visitor picked by hand. */
export function storeLanguage(lng: Language): void {
  try {
    localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    /* storage unavailable (private mode) */
  }
}

/** Saved choice → device/browser languages (first supported one) → English. */
export function detectLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    /* storage unavailable (private mode) */
  }
  if (typeof navigator !== "undefined") {
    const browser = navigator.languages?.map((l) => l.slice(0, 2)).find(isLanguage);
    if (browser) return browser;
  }
  return "en";
}
