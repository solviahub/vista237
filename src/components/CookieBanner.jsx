import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export default function CookieBanner() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const dismissed = window.localStorage.getItem("vista237-cookie-consent");
      if (!dismissed) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      window.localStorage.setItem("vista237-cookie-consent", "accepted");
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[60] p-4 md:p-6">
      <div className="container-vista bg-[var(--color-forest)] text-white rounded-2xl shadow-[var(--shadow-card-hover)] px-6 py-5 flex flex-col md:flex-row items-start md:items-center gap-4 justify-between">
        <p className="text-sm text-white/80 max-w-2xl">
          {t("legal.cookieText")}{" "}
          <Link to="/legal" className="underline" style={{ color: "var(--color-gold)" }}>
            {t("footer.legalHeading")}
          </Link>
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button type="button" onClick={accept} className="btn-primary !py-2.5 !px-5 text-xs">
            {t("legal.accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
