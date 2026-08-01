import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

export default function Press() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHero image={images.mountCameroonForest} eyebrow="Vista237" title={t("press.heroTitle")} subtitle={t("press.heroSubtitle")} compact />
      <section className="section bg-ivory">
        <div className="container-vista max-w-2xl mx-auto text-center">
          <p className="text-[#555] leading-relaxed">{t("press.text")}</p>
        </div>
      </section>
    </div>
  );
}
