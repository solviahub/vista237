import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

export default function FAQs() {
  const { t } = useLanguage();
  const items = t("faqs.items");
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div>
      <PageHero image={images.bafutPalace} eyebrow="Vista237" title={t("faqs.heroTitle")} subtitle={t("faqs.heroSubtitle")} compact />

      <section className="section bg-ivory">
        <div className="container-vista max-w-3xl mx-auto space-y-4">
          {items.map((item, i) => {
            const open = openIdx === i;
            return (
              <div key={item.q} className="card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  aria-expanded={open}
                >
                  <span className="font-display font-semibold text-[var(--color-forest)]">{item.q}</span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform ${open ? "rotate-45" : ""}`}
                    style={{ backgroundColor: "var(--color-gold)" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14">
                      <path d="M7 1v12M1 7h12" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                {open && (
                  <div className="px-6 pb-6 -mt-1">
                    <p className="text-sm text-[#555] leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
