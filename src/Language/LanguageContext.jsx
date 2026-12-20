import { createContext, useContext, useState, useEffect } from "react";
import i18n from "./i18n";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("cv-language") || i18n.language || "en";
    } catch {
      return i18n.language || "en";
    }
  });

  useEffect(() => {
    i18n.changeLanguage(language);
    try {
      localStorage.setItem("cv-language", language);
    } catch {
      /* storage unavailable */
    }
  }, [language]);

  const changeLanguage = (lng) => {
    setLanguage(lng);
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
