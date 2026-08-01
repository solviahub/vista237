import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import { pillarIcons } from "../components/Icons";
import VideoEmbed from "../components/VideoEmbed";

export default function Home() {
  const { t } = useLanguage();
  const pillars = t("home.pillars");

  const destinationCards = [
    { to: "/destinations/kribi", image: images.lobeFalls, title: "Kribi & Lobé Falls" },
    { to: "/destinations", image: images.mountCameroonHero, title: "Mount Cameroon" },
    { to: "/destinations", image: images.wazaElephant, title: "Waza National Park" },
    { to: "/destinations", image: images.foumbanPalace, title: "Foumban & Bafut" },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen min-h-[640px] flex items-center">
        <img
          src={images.mountCameroonHero}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="relative container-vista w-full px-6 md:px-10 lg:px-16">
          <p className="eyebrow !text-[var(--color-sand)] mb-5 animate-fade-up">{t("home.heroEyebrow")}</p>
          <h1
            className="font-display text-5xl md:text-7xl font-bold text-white max-w-3xl text-balance animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            {t("home.heroTitle")}
          </h1>
          <p
            className="mt-6 text-white/80 max-w-xl text-base md:text-lg text-balance animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            {t("home.heroSubtitle")}
          </p>
          <div className="mt-9 flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Link to="/destinations" className="btn-primary">
              {t("home.ctaExplore")}
            </Link>
            <Link to="/planner" className="btn-ghost-light">
              {t("home.ctaPlan")}
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60">
          <svg width="20" height="32" viewBox="0 0 20 32" className="animate-bounce">
            <rect x="1" y="1" width="18" height="30" rx="9" stroke="currentColor" fill="none" />
            <circle cx="10" cy="9" r="2" fill="currentColor" />
          </svg>
        </div>
      </section>

      {/* Why Cameroon intro */}
      <section className="section bg-ivory">
        <div className="container-vista grid lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">{t("home.introEyebrow")}</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--color-forest)] text-balance">
              {t("home.introTitle")}
            </h2>
            <div className="divider-gold mt-6 mb-0 !mx-0" />
          </div>
          <div className="lg:col-span-7">
            <p className="text-[#444] leading-relaxed text-base md:text-lg text-balance">{t("home.introText")}</p>
          </div>
        </div>

        {/* Four pillars — echoes the logo's four motifs */}
        <div className="container-vista grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {pillars.map((p, i) => {
            const Icon = pillarIcons[i];
            return (
              <div key={p.title} className="card p-7">
                <div className="pillar-icon mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--color-forest)] mb-2">{p.title}</h3>
                <p className="text-sm text-[#555] leading-relaxed">{p.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Destinations preview */}
      <section className="section" style={{ backgroundColor: "var(--color-sand)" }}>
        <div className="container-vista">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow mb-4">{t("home.destinationsEyebrow")}</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--color-forest)]">
                {t("home.destinationsTitle")}
              </h2>
              <p className="mt-3 text-[#555] max-w-xl">{t("home.destinationsText")}</p>
            </div>
            <Link to="/destinations" className="btn-dark shrink-0 w-fit">
              {t("common.viewAll")}
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinationCards.map((d) => (
              <Link key={d.title} to={d.to} className="card group block">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={d.image}
                    alt={d.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <h3 className="absolute bottom-4 left-4 right-4 font-display text-white font-semibold text-lg">
                    {d.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Video showcase */}
      <section className="section bg-ivory">
        <div className="container-vista grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow mb-4">{t("home.videoEyebrow")}</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--color-forest)] text-balance">
              {t("home.videoTitle")}
            </h2>
            <p className="mt-4 text-[#555] max-w-md text-balance">{t("home.videoText")}</p>
          </div>
          <VideoEmbed youtubeId="76jgHCdBToU" title="Welcome to Cameroon, Africa in Miniature" />
        </div>
      </section>

      {/* Planner teaser */}
      <section className="relative section bg-forest-gradient text-white overflow-hidden">
        <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full opacity-10" style={{ backgroundColor: "var(--color-gold)" }} />
        <div className="container-vista relative grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="eyebrow !text-[var(--color-sand)] mb-4">{t("home.plannerEyebrow")}</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-balance">{t("home.plannerTitle")}</h2>
            <p className="mt-4 text-white/75 max-w-md text-balance">{t("home.plannerText")}</p>
            <Link to="/planner" className="btn-primary mt-8">
              {t("home.plannerCta")}
            </Link>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-error)]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-warning)]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-success)]" />
            </div>
            <p className="text-sm text-white/60 mb-3">7 days, wildlife and mountains, budget XAF 1,300,000</p>
            <div className="rounded-xl bg-white/10 p-4 text-sm leading-relaxed text-white/85">
              3 nights Waza safari · 2 nights Mt Cameroon trek · 2 nights Limbe beach — est. XAF 1,150,000.
            </div>
          </div>
        </div>
      </section>

      {/* Trust / stats */}
      <section className="section bg-ivory">
        <div className="container-vista text-center max-w-2xl mx-auto">
          <p className="eyebrow !mx-auto justify-center mb-4">{t("home.trustEyebrow")}</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[var(--color-forest)]">{t("home.trustTitle")}</h2>
          <p className="mt-4 text-[#555] text-balance">{t("home.trustText")}</p>
        </div>

        <div className="container-vista grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 text-center">
          {[
            { n: "5,000+", l: t("home.statTravelers") },
            { n: "150+", l: t("home.statPartners") },
            { n: "10", l: t("home.statRegions") },
            { n: "2", l: t("home.statLanguages") },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-4xl md:text-5xl font-bold" style={{ color: "var(--color-gold)" }}>
                {s.n}
              </div>
              <p className="mt-2 text-sm text-[#555]">{s.l}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
