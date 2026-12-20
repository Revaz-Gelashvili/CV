import "i18next";
import type en from "../i18n/locales/en.json";

// Type-safe translation keys: t("hero.title") is checked at compile time.
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: { translation: typeof en };
    returnNull: false;
  }
}
