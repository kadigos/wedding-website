"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { translations, type Language } from "@/src/i18n/translations";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  text: (typeof translations)[Language];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "wedding-site-language";

function applyDocumentLanguage(language: Language) {
  const localizedText = translations[language];
  document.documentElement.lang = language;
  document.title = localizedText.pageTitle;
  document.querySelector('meta[name="description"]')?.setAttribute("content", localizedText.pageDescription);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", localizedText.pageTitle);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", localizedText.pageDescription);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const preferred = saved === "en" || saved === "el"
      ? saved
      : navigator.language.toLowerCase().startsWith("el") ? "el" : "en";
    setLanguageState(preferred);
    applyDocumentLanguage(preferred);
  }, []);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    applyDocumentLanguage(nextLanguage);
  }, []);

  const value = useMemo(() => ({ language, setLanguage, text: translations[language] }), [language, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
