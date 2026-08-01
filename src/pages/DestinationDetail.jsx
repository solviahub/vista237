import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";
import VideoEmbed from "../components/VideoEmbed";

export default function DestinationDetail() {
  const { t } = useLanguage();
  const k = t("destinationDetail.kribi");

  const sections = [
    { heading: k.geoHeading, text: k.geoText, image: images.lobeFalls },
    { heading: k.doHeading, text: k.doText, image: images.kribiBeach },
    { heading: k.logisticsHeading, text: k.logisticsText, image: images.kribiLighthouse },
  ];

  return (
    <div>
      <PageHero image={images.lobeFalls} eyebrow="Kribi, South Region" title={k.title} subtitle={k.subtitle} />

      <section className="section bg-ivory">
        <div className="container-vista space-y-20">
          {sections.map((s, i) => (
            <div key={s.heading} className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="rounded-[18px] overflow-hidden shadow-[var(--shadow-card)] h-80">
                <img src={s.image} alt={s.heading} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div>
                <span className="badge mb-4">{`0${i + 1}`}</span>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--color-forest)] mb-4">{s.heading}</h2>
                <p className="text-[#555] leading-relaxed text-balance">{s.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="container-vista mt-20">
          <p className="eyebrow mb-4">{k.videoCaption}</p>
          <VideoEmbed youtubeId="gnj39YQNrkA" title={k.videoCaption} />
        </div>

        <div className="container-vista mt-20 rounded-2xl p-10 md:p-14 text-center bg-forest-gradient text-white">
          <h3 className="font-display text-2xl md:text-3xl font-bold mb-6">Kribi & Lobé Falls</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/hotels" className="btn-primary">
              {k.ctaHotel}
            </Link>
            <button type="button" className="btn-ghost-light">
              {k.ctaMap}
            </button>
          </div>
        </div>

        <div className="container-vista mt-10 text-center">
          <Link to="/destinations" className="text-sm font-semibold" style={{ color: "var(--color-gold)" }}>
            ← {t("common.backTo")} {t("nav.destinations")}
          </Link>
        </div>
      </section>
    </div>
  );
}
