import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!moreOpen) return;
    const onClickOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [moreOpen]);

  const primaryLinks = [
    { to: "/destinations", label: t("nav.destinations") },
    { to: "/experiences", label: t("nav.experiences") },
    { to: "/itineraries", label: t("nav.itineraries") },
    { to: "/hotels", label: t("nav.hotels") },
    { to: "/planner", label: t("nav.planner") },
  ];

  const moreLinks = [
    { to: "/visa-travel-info", label: t("nav.visa") },
    { to: "/safety", label: t("nav.safety") },
    { to: "/healthcare", label: t("nav.healthcare") },
    { to: "/faqs", label: t("nav.faqs") },
    { to: "/about", label: t("nav.about") },
    { to: "/partners", label: t("nav.partners") },
    { to: "/journal", label: t("nav.blog") },
    { to: "/careers", label: t("nav.careers") },
    { to: "/press", label: t("nav.press") },
    { to: "/contact", label: t("nav.contact") },
  ];

  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? "active" : ""} ${scrolled ? "text-[#222]" : "text-white"}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur shadow-[0_2px_20px_rgba(17,26,16,0.08)]" : "bg-transparent"
      }`}
    >
      <nav className="container-vista flex items-center justify-between px-6 md:px-10 lg:px-16 py-4">
        <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill={scrolled ? "#111A10" : "#F5F1E8"} />
            <path d="M14 14 L32 46 L50 14" stroke="#D4A45B" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="46" r="3" fill="#D4A45B" />
          </svg>
          <span className={`font-display text-xl font-bold tracking-wide ${scrolled ? "text-[var(--color-forest)]" : "text-white"}`}>
            VISTA237
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {primaryLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              className={`nav-link flex items-center gap-1 ${scrolled ? "text-[#222]" : "text-white"}`}
              aria-expanded={moreOpen}
            >
              {t("nav.more")}
              <svg width="10" height="10" viewBox="0 0 10 10" className={`transition-transform ${moreOpen ? "rotate-180" : ""}`}>
                <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.3" fill="none" />
              </svg>
            </button>
            {moreOpen && (
              <div className="absolute top-full right-0 mt-3 w-56 rounded-xl bg-white shadow-[var(--shadow-card-hover)] border border-[var(--color-sand)] py-2 overflow-hidden z-50">
                {moreLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setMoreOpen(false)}
                    className="block px-4 py-2.5 text-sm text-[#333] hover:bg-[var(--color-ivory)] hover:text-[var(--color-gold)]"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <LanguageSwitcher dark={!scrolled} />
          <Link to="/planner" className="btn-primary !py-2.5 !px-5 text-xs">
            {t("nav.cta")}
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${scrolled ? "bg-[var(--color-forest)]" : "bg-white"} ${open ? "translate-y-2 rotate-45" : ""}`} />
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${scrolled ? "bg-[var(--color-forest)]" : "bg-white"} ${open ? "opacity-0" : ""}`} />
          <div className={`w-6 h-0.5 transition-all ${scrolled ? "bg-[var(--color-forest)]" : "bg-white"} ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-white border-t border-[var(--color-sand)] max-h-[80vh] overflow-y-auto">
          <div className="px-6 py-5 flex flex-col gap-1">
            {[...primaryLinks, ...moreLinks].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-medium text-[#333] border-b border-[var(--color-ivory)]"
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-4 flex items-center justify-between">
              <LanguageSwitcher />
              <Link to="/planner" onClick={() => setOpen(false)} className="btn-primary !py-2.5 !px-5 text-xs">
                {t("nav.cta")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
