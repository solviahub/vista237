import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-forest-gradient text-white px-6">
      <div className="text-center max-w-md">
        <p className="font-display text-7xl font-bold mb-4" style={{ color: "var(--color-gold)" }}>
          404
        </p>
        <h1 className="font-display text-2xl font-bold mb-3">{t("notFound.title")}</h1>
        <p className="text-white/70 mb-8">{t("notFound.text")}</p>
        <Link to="/" className="btn-primary">
          {t("notFound.cta")}
        </Link>
      </div>
    </div>
  );
}
