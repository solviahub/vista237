import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

export default function Planner() {
  const { t } = useLanguage();
  const interests = t("planner.interests");
  const fragments = t("planner.routeFragments");

  const [days, setDays] = useState(7);
  const [budget, setBudget] = useState(900000);
  const [selected, setSelected] = useState([0, 2]);
  const [result, setResult] = useState(null);

  const fmt = (n) => new Intl.NumberFormat("en-US").format(n);

  const toggle = (i) => {
    setSelected((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  };

  const generate = () => {
    const picks = selected.length ? selected : [0, 1, 2];
    const chosen = picks.map((i) => fragments[i]);
    const estimate = Math.round((Number(budget) || 900000) * 0.9);
    const greeting = t("planner.greeting").replace("{days}", days).replace("{budget}", fmt(budget));
    const closing = t("planner.closing").replace("{estimate}", fmt(estimate));
    setResult({ greeting, chosen, closing });
  };

  return (
    <div>
      <PageHero image={images.mountCameroonForest} eyebrow="Vista237" title={t("planner.heroTitle")} subtitle={t("planner.heroSubtitle")} compact />

      <section className="section bg-ivory">
        <div className="container-vista grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 card p-8 h-fit sticky top-28">
            <label className="block text-sm font-semibold text-[var(--color-forest)] mb-2">{t("planner.daysLabel")}</label>
            <input
              type="range"
              min="2"
              max="21"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="w-full accent-[var(--color-gold)] mb-1"
            />
            <p className="text-sm text-[#666] mb-6">
              {days} {t("common.days")}
            </p>

            <label className="block text-sm font-semibold text-[var(--color-forest)] mb-2">{t("planner.budgetLabel")}</label>
            <input
              type="number"
              min="100000"
              step="25000"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="input-field mb-6"
            />

            <label className="block text-sm font-semibold text-[var(--color-forest)] mb-3">{t("planner.interestLabel")}</label>
            <div className="flex flex-wrap gap-2 mb-8">
              {interests.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => toggle(i)}
                  className={`text-xs font-medium px-3.5 py-2 rounded-full border transition-colors ${
                    selected.includes(i)
                      ? "text-white border-transparent"
                      : "border-[var(--color-stone)] text-[#555] hover:border-[var(--color-gold)]"
                  }`}
                  style={selected.includes(i) ? { backgroundColor: "var(--color-gold)" } : {}}
                >
                  {label}
                </button>
              ))}
            </div>

            <button type="button" onClick={generate} className="btn-primary w-full">
              {result ? t("planner.regenerate") : t("planner.generate")}
            </button>

            <p className="text-xs text-[#888] mt-5 leading-relaxed">{t("planner.privacyNote")}</p>
          </div>

          <div className="lg:col-span-3">
            {!result && (
              <div className="h-full min-h-[320px] rounded-2xl border-2 border-dashed border-[var(--color-stone)] flex items-center justify-center p-10 text-center">
                <p className="text-[#777] max-w-sm">{t("planner.promptLabel")}</p>
              </div>
            )}
            {result && (
              <div className="rounded-2xl bg-forest-gradient text-white p-8 md:p-10 animate-fade-up">
                <h3 className="font-display text-xl font-semibold mb-4" style={{ color: "var(--color-gold)" }}>
                  {t("planner.resultHeading")}
                </h3>
                <p className="text-white/85 mb-5">{result.greeting}</p>
                <ul className="space-y-3 mb-6">
                  {result.chosen.map((c, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span
                        className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold text-white mt-0.5"
                        style={{ backgroundColor: "var(--color-gold)" }}
                      >
                        {i + 1}
                      </span>
                      <p className="text-sm text-white/90 leading-relaxed">{c}</p>
                    </li>
                  ))}
                </ul>
                <p className="text-white/85 font-medium mb-6">{result.closing}</p>
                <p className="text-xs text-white/50">{t("planner.disclaimer")}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
