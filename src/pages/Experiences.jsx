import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";
import VideoEmbed from "../components/VideoEmbed";

const shots = [
  images.wazaElephant,
  images.kribiBeach,
  images.mountCameroonHero,
  images.bafutPalace,
  images.crossRiverGorilla,
  images.foumbanPalace,
];

export default function Experiences() {
  const { t } = useLanguage();
  const items = t("experiences.items");

  return (
    <div>
      <PageHero image={images.crossRiverGorilla} eyebrow="Vista237" title={t("experiences.heroTitle")} subtitle={t("experiences.heroSubtitle")} />

      <section className="section bg-ivory">
        <div className="container-vista grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div key={item.title} className="card overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img src={shots[i % shots.length]} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-[var(--color-forest)] mb-2">{item.title}</h3>
                <p className="text-sm text-[#555] leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="container-vista max-w-3xl mx-auto mt-16">
          <VideoEmbed youtubeId="ZS8GaXHP9D4" title="This is Cameroon" />
        </div>
      </section>
    </div>
  );
}
