import React from "react";
import { useTranslation } from "react-i18next";
import { MapPin, Mail, Phone, CalendarClock } from "lucide-react";
import Header from "../Header";
import Footer from "../Footer";
import PageHero from "./PageHero";
import { TRUST_INFO } from "../../config/trustInfo";

// Shared layout for the Terms, Privacy and Donation policy pages (locale namespace `policyPages.<ns>`).
// Default (Terms, Donation): sections 1..7 are the body and section 8 ("contact") is the closing card.
// grievance (Privacy): all `sections` are the body and the closing card is the DPDP Grievance Officer block.
const PolicyLayout = ({ ns, sections = 8, grievance = false }) => {
  const { t } = useTranslation();
  const k = (key) => t(`policyPages.${ns}.${key}`);
  const body = Array.from({ length: grievance ? sections : sections - 1 }, (_, i) => i + 1);
  const go = TRUST_INFO.grievanceOfficer;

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

            <section id={grievance ? "grievance" : undefined} className="mt-6 scroll-mt-28 rounded-[20px] bg-ink p-6 text-white sm:p-10">
              <h2 className="text-xl font-extrabold !text-white">{k(grievance ? "grievanceTitle" : `section${sections}Title`)}</h2>
              <p className="mt-3 leading-relaxed text-white/75">{k(grievance ? "grievanceText" : `section${sections}Text`)}</p>
              {grievance && go.name && <p className="mt-4 text-lg font-bold">{go.name}</p>}
              <ul className="mt-6 space-y-3 text-[15px] text-white/85">
                <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{k("contactAddress")}</li>
                <li className="flex gap-3">
                  <Mail size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                  {grievance ? <a href={`mailto:${go.email}`} className="underline underline-offset-4">{go.email}</a> : k("contactEmail")}
                </li>
                <li className="flex gap-3"><Phone size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{k("contactPhone")}</li>
              </ul>
              {grievance && <p className="mt-6 leading-relaxed text-white/75">{k("boardText")}</p>}
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default PolicyLayout;
