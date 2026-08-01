import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

export default function Legal() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHero image={images.bafutPalace} eyebrow="Vista237" title={t("legal.heroTitle")} subtitle={t("legal.heroSubtitle")} compact />
      <section className="section bg-ivory">
        <div className="container-vista max-w-2xl mx-auto space-y-8">
          <p className="text-[#555] leading-relaxed">{t("legal.text")}</p>
          <div className="card p-8">
            <h3 className="font-display text-lg font-semibold text-[var(--color-forest)] mb-2">{t("legal.cookieTitle")}</h3>
            <p className="text-sm text-[#555] leading-relaxed">{t("legal.cookieText")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
