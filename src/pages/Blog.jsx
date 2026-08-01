import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

const covers = [images.mountCameroonHero, images.lobeFalls, images.bafutPalace];

export default function Blog() {
  const { t } = useLanguage();
  const posts = t("blog.posts");

  return (
    <div>
      <PageHero image={images.foumbanPalace} eyebrow="Vista237" title={t("blog.heroTitle")} subtitle={t("blog.heroSubtitle")} compact />

      <section className="section bg-ivory">
        <div className="container-vista grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <article key={p.title} className="card overflow-hidden">
              <div className="h-48">
                <img src={covers[i % covers.length]} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-6">
                <p className="text-xs text-[#999] mb-2">5 {t("common.minutesRead")}</p>
                <h3 className="font-display text-lg font-semibold text-[var(--color-forest)] mb-2">{p.title}</h3>
                <p className="text-sm text-[#555] mb-4 leading-relaxed">{p.excerpt}</p>
                <span className="text-xs font-semibold" style={{ color: "var(--color-gold)" }}>
                  {t("common.readMore")} →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
