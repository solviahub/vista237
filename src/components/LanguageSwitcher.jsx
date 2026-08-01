import { useLanguage } from "../i18n/LanguageContext";

export default function LanguageSwitcher({ dark = false }) {
  const { lang, setLang } = useLanguage();

  const base = "px-2.5 py-1 text-xs font-semibold rounded-full transition-colors";
  const inactiveDark = "text-white/60 hover:text-white";
  const inactiveLight = "text-forest/50 hover:text-forest";
  const active = "bg-[var(--color-gold)] text-white";

  return (
    <div
      className={`flex items-center gap-1 rounded-full border px-1 py-1 ${
        dark ? "border-white/25" : "border-[var(--color-stone)]"
      }`}
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`${base} ${lang === "en" ? active : dark ? inactiveDark : inactiveLight}`}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("fr")}
        className={`${base} ${lang === "fr" ? active : dark ? inactiveDark : inactiveLight}`}
        aria-pressed={lang === "fr"}
      >
        FR
      </button>
    </div>
  );
}
