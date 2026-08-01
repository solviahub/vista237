import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "./translations/en";
import fr from "./translations/fr";

const dictionaries = { en, fr };

const LanguageContext = createContext(null);

function detectInitialLanguage() {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem("vista237-lang");
    if (saved === "en" || saved === "fr") return saved;
  } catch {
    // ignore storage access issues (e.g. private browsing)
  }
  const browserLang = (navigator.language || navigator.userLanguage || "en").toLowerCase();
  return browserLang.startsWith("fr") ? "fr" : "en";
}

function getByPath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem("vista237-lang", lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const setLang = (next) => setLangState(next === "fr" ? "fr" : "en");
  const toggleLang = () => setLangState((l) => (l === "en" ? "fr" : "en"));

  const t = useMemo(() => {
    return (key, fallback = "") => {
      const dict = dictionaries[lang] || dictionaries.en;
      const value = getByPath(dict, key);
      if (value !== undefined) return value;
      const enValue = getByPath(dictionaries.en, key);
      return enValue !== undefined ? enValue : fallback || key;
    };
  }, [lang]);

  const value = { lang, setLang, toggleLang, t };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
