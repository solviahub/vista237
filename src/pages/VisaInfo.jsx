import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";
import { PillarIcon } from "../components/Icons";

export default function VisaInfo() {
  const { t } = useLanguage();
  const sections = t("visa.sections");

  return (
    <div>
      <PageHero image={images.kribiLighthouse} eyebrow="Vista237" title={t("visa.heroTitle")} subtitle={t("visa.heroSubtitle")} compact />

      <section className="section bg-ivory">
        <div className="container-vista grid md:grid-cols-2 gap-6">
          {sections.map((s) => (
            <div key={s.title} className="card p-7 flex gap-5">
              <div className="pillar-icon shrink-0">
                <PillarIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--color-forest)] mb-2">{s.title}</h3>
                <p className="text-sm text-[#555] leading-relaxed">{s.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="container-vista mt-12 text-center">
          <button type="button" className="btn-primary">
            {t("visa.cta")}
          </button>
        </div>
      </section>
    </div>
  );
}
