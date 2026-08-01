import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

export default function Partners() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHero image={images.mountCameroonHero} eyebrow="Vista237" title={t("partners.heroTitle")} subtitle={t("partners.heroSubtitle")} compact />

      <section className="section bg-ivory">
        <div className="container-vista grid lg:grid-cols-2 gap-10">
          <div className="card p-8">
            <h2 className="font-display text-2xl font-bold text-[var(--color-forest)] mb-3">{t("partners.trustHeading")}</h2>
            <p className="text-[#555] leading-relaxed">{t("partners.trustText")}</p>
          </div>
          <div className="card p-8" style={{ backgroundColor: "var(--color-forest)" }}>
            <h2 className="font-display text-2xl font-bold text-white mb-3">{t("partners.joinHeading")}</h2>
            <p className="text-white/70 leading-relaxed mb-6">{t("partners.joinText")}</p>
            <button type="button" className="btn-primary">
              {t("partners.joinCta")}
            </button>
          </div>
        </div>

        <div className="container-vista mt-10">
          <div className="card p-8">
            <h2 className="font-display text-xl font-bold text-[var(--color-forest)] mb-3">{t("partners.verifyHeading")}</h2>
            <p className="text-[#555] leading-relaxed">{t("partners.verifyText")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
