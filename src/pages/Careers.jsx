import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

export default function Careers() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHero image={images.wazaGiraffe} eyebrow="Vista237" title={t("careers.heroTitle")} subtitle={t("careers.heroSubtitle")} compact />
      <section className="section bg-ivory">
        <div className="container-vista max-w-2xl mx-auto text-center">
          <p className="text-[#555] leading-relaxed mb-8">{t("careers.text")}</p>
          <div className="card p-10">
            <p className="text-[#777]">{t("careers.empty")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
