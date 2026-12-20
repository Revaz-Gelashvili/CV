import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { detectLanguage, resources } from "./config";

void i18n.use(initReactI18next).init({
  resources,
  lng: detectLanguage(),
  fallbackLng: "en",
  interpolation: { escapeValue: false },
  returnNull: false,
});

function applyDocumentLanguage(lng: string) {
  document.documentElement.lang = lng;
  document.body.dataset.lang = lng;
}

applyDocumentLanguage(i18n.language);

// Only an explicit choice is stored (see useLanguage), so until the visitor
// picks a language the site keeps following the device's language.
i18n.on("languageChanged", applyDocumentLanguage);

export default i18n;
