import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

export default function Healthcare() {
  const { t } = useLanguage();
  const sections = t("healthcare.sections");

  return (
    <div>
      <PageHero image={images.mountCameroonForest} eyebrow="Vista237" title={t("healthcare.heroTitle")} subtitle={t("healthcare.heroSubtitle")} compact />

      <section className="section bg-ivory">
        <div className="container-vista grid md:grid-cols-2 gap-6">
          {sections.map((s) => (
            <div key={s.title} className="card p-7">
              <h3 className="font-display text-lg font-semibold text-[var(--color-forest)] mb-2">{s.title}</h3>
              <p className="text-sm text-[#555] leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
