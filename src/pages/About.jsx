import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";
import { pillarIcons } from "../components/Icons";

export default function About() {
  const { t } = useLanguage();
  const values = t("about.values");

  return (
    <div>
      <PageHero image={images.foumbanPalace} eyebrow="Vista237" title={t("about.heroTitle")} subtitle={t("about.heroSubtitle")} compact />

      <section className="section bg-ivory">
        <div className="container-vista grid md:grid-cols-2 gap-10">
          <div className="card p-8">
            <h2 className="font-display text-2xl font-bold text-[var(--color-forest)] mb-3">{t("about.missionHeading")}</h2>
            <p className="text-[#555] leading-relaxed">{t("about.missionText")}</p>
          </div>
          <div className="card p-8">
            <h2 className="font-display text-2xl font-bold text-[var(--color-forest)] mb-3">{t("about.visionHeading")}</h2>
            <p className="text-[#555] leading-relaxed">{t("about.visionText")}</p>
          </div>
        </div>

        <div className="container-vista mt-16">
          <h2 className="font-display text-2xl font-bold text-[var(--color-forest)] mb-8 text-center">{t("about.valuesHeading")}</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = pillarIcons[i % pillarIcons.length];
              return (
                <div key={v.title} className="text-center p-8 rounded-[18px]" style={{ backgroundColor: "var(--color-sand)" }}>
                  <div className="pillar-icon mx-auto mb-4" style={{ backgroundColor: "white" }}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-semibold text-[var(--color-forest)] mb-2">{v.title}</h3>
                  <p className="text-sm text-[#555]">{v.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
