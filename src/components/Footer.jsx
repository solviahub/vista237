import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { pillarIcons } from "./Icons";

export default function Footer() {
  const { t } = useLanguage();

  const exploreLinks = [
    { to: "/destinations", label: t("nav.destinations") },
    { to: "/experiences", label: t("nav.experiences") },
    { to: "/itineraries", label: t("nav.itineraries") },
    { to: "/journal", label: t("nav.blog") },
  ];
  const planLinks = [
    { to: "/hotels", label: t("nav.hotels") },
    { to: "/planner", label: t("nav.planner") },
    { to: "/visa-travel-info", label: t("nav.visa") },
    { to: "/safety", label: t("nav.safety") },
    { to: "/healthcare", label: t("nav.healthcare") },
  ];
  const companyLinks = [
    { to: "/about", label: t("nav.about") },
    { to: "/partners", label: t("nav.partners") },
    { to: "/careers", label: t("nav.careers") },
    { to: "/press", label: t("nav.press") },
    { to: "/contact", label: t("nav.contact") },
  ];

  return (
    <footer className="bg-forest-gradient text-white">
      <div className="container-vista px-6 md:px-10 lg:px-16 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 pb-12 border-b border-white/10">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
                <rect width="64" height="64" rx="14" fill="#F5F1E8" />
                <path d="M14 14 L32 46 L50 14" stroke="#D4A45B" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="32" cy="46" r="3" fill="#D4A45B" />
              </svg>
              <span className="font-display text-xl font-bold">VISTA237</span>
            </Link>
            <p className="text-sm italic mb-1" style={{ color: "var(--color-gold)" }}>
              {t("footer.tagline")}
            </p>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">{t("footer.blurb")}</p>
            <div className="flex items-center gap-3 mt-5">
              {pillarIcons.map((Icon, i) => (
                <span key={i} className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center" style={{ color: "var(--color-gold)" }}>
                  <Icon className="w-4 h-4" />
                </span>
              ))}
            </div>
          </div>

          <FooterCol heading={t("footer.explore")} links={exploreLinks} />
          <FooterCol heading={t("footer.plan")} links={planLinks} />
          <FooterCol heading={t("footer.company")} links={companyLinks} />

          <div className="col-span-2 md:col-span-1">
            <h4 className="font-display text-sm font-semibold mb-4" style={{ color: "var(--color-gold)" }}>
              {t("footer.newsletterHeading")}
            </h4>
            <p className="text-xs text-white/60 mb-3">{t("footer.newsletterText")}</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-2"
            >
              <input
                type="email"
                required
                placeholder={t("footer.emailPlaceholder")}
                className="rounded-lg px-3 py-2 text-xs bg-white/10 border border-white/20 placeholder-white/40 text-white focus:outline-none focus:border-[var(--color-gold)]"
              />
              <button type="submit" className="btn-primary !py-2 !px-4 text-xs w-fit">
                {t("footer.subscribe")}
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} Vista237. {t("footer.rights")}
          </p>
          <div className="flex items-center gap-5">
            <Link to="/legal" className="hover:text-white">
              {t("footer.legalHeading")}
            </Link>
            <span>{t("footer.madeFor")}</span>
            <span className="hidden md:inline text-white/20">|</span>
            <span className="flex items-center gap-1.5">
              {t("footer.poweredBy")}
              <a
                href="https://solviahub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
                style={{ color: "var(--color-gold)" }}
              >
                SolviaHub Systems
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ heading, links }) {
  return (
    <div>
      <h4 className="font-display text-sm font-semibold mb-4" style={{ color: "var(--color-gold)" }}>
        {heading}
      </h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="text-sm text-white/70 hover:text-white transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
