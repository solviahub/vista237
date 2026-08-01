import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

const covers = [images.mountCameroonHero, images.wazaElephant];
const estCosts = ["XAF 620,000 – 780,000", "XAF 1,050,000 – 1,250,000"];

export default function Itineraries() {
  const { t } = useLanguage();
  const items = t("itineraries.items");

  return (
    <div>
      <PageHero image={images.mountCameroonForest} eyebrow="Vista237" title={t("itineraries.heroTitle")} subtitle={t("itineraries.heroSubtitle")} />

      <section className="section bg-ivory space-y-16">
        <div className="container-vista space-y-16">
          {items.map((it, i) => (
            <div key={it.title} className="card overflow-hidden lg:flex">
              <div className="lg:w-2/5 h-64 lg:h-auto">
                <img src={covers[i % covers.length]} alt={it.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-8 lg:p-10 flex-1">
                <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
                  <h2 className="font-display text-2xl font-bold text-[var(--color-forest)]">{it.title}</h2>
                  <span className="badge">
                    {t("itineraries.estCost")}: {estCosts[i % estCosts.length]}
                  </span>
                </div>
                <p className="text-[#555] mb-7">{it.summary}</p>
                <ol className="space-y-4">
                  {it.days.map((d) => (
                    <li key={d.title} className="flex gap-4">
                      <span
                        className="shrink-0 w-16 text-center rounded-full py-1 text-xs font-semibold h-fit"
                        style={{ backgroundColor: "var(--color-sand)", color: "var(--color-forest)" }}
                      >
                        {t("common.days") === "days" ? `Day ${d.day}` : `Jour ${d.day}`}
                      </span>
                      <div>
                        <h4 className="font-semibold text-sm text-[var(--color-forest)]">{d.title}</h4>
                        <p className="text-sm text-[#666]">{d.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>

        <div className="container-vista text-center pt-6">
          <p className="text-[#555] mb-5">{t("home.plannerText")}</p>
          <Link to="/planner" className="btn-primary">
            {t("home.plannerCta")}
          </Link>
        </div>
      </section>
    </div>
  );
}
