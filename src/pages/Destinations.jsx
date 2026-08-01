import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";
import { pillarIcons } from "../components/Icons";

const categoryImages = [images.mountCameroonForest, images.kribiBeach, images.wazaGiraffe, images.bafutPalace];

const spotlight = [
  { to: "/destinations/kribi", image: images.lobeFalls, title: "Kribi & Lobé Falls", tag: "Coast" },
  { to: "/destinations", image: images.mountCameroonHero, title: "Mount Cameroon", tag: "Mountains" },
  { to: "/destinations", image: images.wazaElephant, title: "Waza National Park", tag: "Wildlife" },
  { to: "/destinations", image: images.foumbanPalace, title: "Foumban", tag: "Heritage" },
  { to: "/destinations", image: images.bafutPalace, title: "Bafut", tag: "Heritage" },
  { to: "/destinations", image: images.crossRiverGorilla, title: "Korup & Limbe Wildlife Centre", tag: "Rainforest" },
];

export default function Destinations() {
  const { t } = useLanguage();
  const categories = t("destinations.categories");

  return (
    <div>
      <PageHero image={images.wazaGiraffe} eyebrow="Vista237" title={t("destinations.heroTitle")} subtitle={t("destinations.heroSubtitle")} />

      <section className="section bg-ivory">
        <div className="container-vista grid md:grid-cols-2 gap-8">
          {categories.map((c, i) => {
            const Icon = pillarIcons[i];
            return (
              <div key={c.title} className="card flex flex-col sm:flex-row overflow-hidden">
                <div className="sm:w-2/5 h-48 sm:h-auto">
                  <img src={categoryImages[i]} alt={c.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-7 flex-1">
                  <div className="pillar-icon !w-11 !h-11 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[var(--color-forest)] mb-2">{c.title}</h3>
                  <p className="text-sm text-[#555] leading-relaxed">{c.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section" style={{ backgroundColor: "var(--color-sand)" }}>
        <div className="container-vista">
          <h2 className="font-display text-3xl font-bold text-[var(--color-forest)] mb-10">{t("destinations.listTitle")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {spotlight.map((d) => (
              <Link key={d.title} to={d.to} className="card group block">
                <div className="relative h-52 overflow-hidden">
                  <img src={d.image} alt={d.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                  <span className="badge absolute top-4 left-4">{d.tag}</span>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <h3 className="font-display font-semibold text-[var(--color-forest)]">{d.title}</h3>
                  <span className="text-xs font-semibold" style={{ color: "var(--color-gold)" }}>
                    {t("destinations.viewGuide")} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
