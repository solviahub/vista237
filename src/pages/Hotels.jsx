import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

const shots = [images.kribiBeach, images.mountCameroonHero, images.lobeFalls, images.mountCameroonForest, images.foumbanPalace, images.bafutPalace];

export default function Hotels() {
  const { t } = useLanguage();
  const hotels = t("hotels.items");

  return (
    <div>
      <PageHero image={images.foumbanPalace} eyebrow="Vista237" title={t("hotels.heroTitle")} subtitle={t("hotels.heroSubtitle")} />

      <section className="section bg-ivory">
        <div className="container-vista grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotels.map((h, i) => (
            <div key={h.name} className="card overflow-hidden">
              <div className="relative h-48">
                <img src={shots[i % shots.length]} alt={h.name} className="w-full h-full object-cover" loading="lazy" />
                <span className="badge absolute top-4 left-4">{h.location}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-semibold text-[var(--color-forest)]">{h.name}</h3>
                  <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: "var(--color-gold)" }}>
                    ★ {h.rating}
                  </span>
                </div>
                <p className="text-sm text-[#666] mb-4 leading-relaxed">{h.desc}</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-[var(--color-forest)]">
                    {h.price} <span className="text-xs font-normal text-[#888]">/ {t("hotels.perNight")}</span>
                  </p>
                  <button type="button" className="btn-secondary !py-2 !px-4 text-xs">
                    {t("common.bookNow")}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
