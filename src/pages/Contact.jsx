import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { images } from "../data/images";
import PageHero from "../components/PageHero";

export default function Contact() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      <PageHero image={images.lobeFalls} eyebrow="Vista237" title={t("contact.heroTitle")} subtitle={t("contact.heroSubtitle")} compact />

      <section className="section bg-ivory">
        <div className="container-vista grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 card p-8">
            {sent ? (
              <div className="text-center py-10">
                <div className="pillar-icon mx-auto mb-4">✓</div>
                <p className="font-display text-lg font-semibold text-[var(--color-forest)]">Merci ! / Thank you!</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[var(--color-forest)] mb-2">{t("contact.nameLabel")}</label>
                  <input type="text" required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[var(--color-forest)] mb-2">{t("contact.emailLabel")}</label>
                  <input type="email" required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[var(--color-forest)] mb-2">{t("contact.messageLabel")}</label>
                  <textarea rows="5" required className="input-field resize-none" />
                </div>
                <button type="submit" className="btn-primary">
                  {t("common.sendMessage")}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-2 card p-8" style={{ backgroundColor: "var(--color-forest)" }}>
            <h3 className="font-display text-lg font-semibold text-white mb-5">{t("contact.officeHeading")}</h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li>hello@vista237.com</li>
              <li>+237 233 43 50 17</li>
              <li>Douala, Littoral, Cameroon</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
