import React from "react";
import { useTranslation } from "react-i18next";
import { MapPin, Mail, Phone, CalendarClock } from "lucide-react";
import Header from "../Header";
import Footer from "../Footer";
import PageHero from "./PageHero";

// Shared layout for the Terms, Privacy and Donation policy pages (locale namespace `policyPages.<ns>`).
// Sections 1-7 are the body; section 8 ("contact") becomes the closing card.
const PolicyLayout = ({ ns }) => {
  const { t } = useTranslation();
  const k = (key) => t(`policyPages.${ns}.${key}`);
  const body = [1, 2, 3, 4, 5, 6, 7];

  return (
    <>
      <Header />
      <main>
        <PageHero compact eyebrow={t("ui.footer.information")} title={k("title")} subtitle={k("subtitle")}>
          <span className="chip !bg-canvas !text-muted">
            <CalendarClock size={14} aria-hidden="true" /> {k("lastUpdated")}
          </span>
        </PageHero>
        <div className="bg-canvas py-12 md:py-16">
          <div className="container-site max-w-4xl">
            <article className="card p-6 sm:p-10 md:p-12">
              <p className="text-lg leading-relaxed text-body">{k("intro")}</p>
              <div className="mt-10 space-y-10">
                {body.map((n) => (
                  <section key={n}>
                    <h2 className="text-xl font-extrabold tracking-tight">{k(`section${n}Title`)}</h2>
                    <p className="mt-3 text-[15px] leading-[1.8] text-body md:text-base">{k(`section${n}Text`)}</p>
                  </section>
                ))}
              </div>
            </article>

            <section className="mt-6 rounded-[20px] bg-ink p-6 text-white sm:p-10">
              <h2 className="text-xl font-extrabold !text-white">{k("section8Title")}</h2>
              <p className="mt-3 leading-relaxed text-white/75">{k("section8Text")}</p>
              <ul className="mt-6 space-y-3 text-[15px] text-white/85">
                <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{k("contactAddress")}</li>
                <li className="flex gap-3"><Mail size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{k("contactEmail")}</li>
                <li className="flex gap-3"><Phone size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{k("contactPhone")}</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PolicyLayout;
