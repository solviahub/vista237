import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

export default function Safety() {
  const { t } = useLanguage();
  const sections = t("safety.sections");

  return (
    <div>
      <PageHero image={images.wazaElephant} eyebrow="Vista237" title={t("safety.heroTitle")} subtitle={t("safety.heroSubtitle")} compact />

      <section className="section bg-ivory">
        <div className="container-vista space-y-6 max-w-3xl mx-auto">
          {sections.map((s, i) => (
            <div key={s.title} className="card p-7 flex gap-5">
              <span
                className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-display font-bold"
                style={{ backgroundColor: "var(--color-sand)", color: "var(--color-forest)" }}
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--color-forest)] mb-2">{s.title}</h3>
                <p className="text-sm text-[#555] leading-relaxed">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
