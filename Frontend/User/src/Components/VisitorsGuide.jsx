import React from "react";
import { useTranslation } from "react-i18next";
import { Clock, MapPinned, BedDouble, Soup, ArrowUpRight, Phone, Mail } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { TRUST_INFO } from "../config/trustInfo";
import Reveal from "./ui/Reveal";

// Locale strings are written as "Label :- value" (en/hi/gu alike); split them so the value can stand out.
const split = (s) => {
  const i = s.indexOf(":-");
  return i < 0 ? [s, ""] : [s.slice(0, i).trim(), s.slice(i + 2).trim()];
};
// "Phone: +91 …" / "Email: …" → the bare value, for tel:/mailto: links.
const after = (s) => s.slice(s.indexOf(":") + 1).trim();

// The locale titles are all caps; show them in sentence case (no effect on Gujarati/Hindi).
const Title = ({ children }) => <h3 className="text-lg font-bold lowercase first-letter:uppercase">{children}</h3>;

const Contact = ({ phone, email }) => (
  <div className="mt-4 flex flex-wrap gap-2">
    <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold min-h-11 text-ink transition-colors hover:border-ink">
      <Phone size={15} aria-hidden="true" className="text-brand" /> {phone}
    </a>
    <a href={`mailto:${email}`} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold min-h-11 text-ink transition-colors hover:border-ink">
      <Mail size={15} aria-hidden="true" className="shrink-0 text-brand" /> <span className="break-all">{email}</span>
    </a>
  </div>
);

const Row = ({ Icon, children, delay }) => (
  <Reveal as="article" delay={delay} className="flex flex-col gap-4 rounded-[24px] border border-line bg-white p-5 sm:flex-row sm:gap-5 sm:p-7">
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blush text-brand-dark">
      <Icon size={22} aria-hidden="true" />
    </span>
    <div className="min-w-0 flex-1 text-base leading-relaxed text-body">{children}</div>
  </Reveal>
);

const VisitorsGuide = () => {
  const { t } = useTranslation();
  const [openLabel, openValue] = split(t("visitorsGuide.timings"));
  const slots = openValue.split(/\s[–-]\s/); // "7 AM TO 1 PM – 3 PM TO 10 PM" → two sessions
  const schedule = ["morningAarti", "bhog", "eveningAarti"].map((k) => split(t(`visitorsGuide.${k}`)));
  const travel = ["railway", "airport"].map((k) => split(t(`visitorsGuide.${k}`)));

  return (
    <section className="section bg-canvas" aria-labelledby="visit-title">
      <div className="container-site">
        <SectionHeading eyebrow={t("ui.visitEyebrow")} title={<span id="visit-title">{t("visitorsGuide.title")}</span>} />

        <div className="mt-12 grid gap-6 lg:grid-cols-[5fr_7fr]">
          {/* temple timings over the sanctum photo */}
          <Reveal as="article" className="relative flex min-h-[540px] flex-col justify-end overflow-hidden rounded-[28px] bg-ink">
            <img src="/photos/mandir/mandir-06-1280.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" aria-hidden="true" />
            <div className="relative m-3 rounded-[22px] bg-white/95 p-6 backdrop-blur sm:m-4 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white"><Clock size={20} aria-hidden="true" /></span>
                <Title>{t("visitorsGuide.dailyActivity")}</Title>
              </div>
              <p className="mt-5 text-sm text-muted">{openLabel}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {slots.map((slot) => (
                  <span key={slot} className="rounded-xl bg-blush px-3.5 py-2 font-bold text-brand-dark">{slot}</span>
                ))}
              </div>
              <dl className="mt-3 divide-y divide-line">
                {schedule.map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="shrink-0 font-bold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm leading-relaxed text-muted italic">{t("visitorsGuide.traditions")}</p>
            </div>
          </Reveal>

          <div className="grid gap-6">
            <Row Icon={MapPinned} delay={0.08}>
              <Title>{t("visitorsGuide.howToReach")}</Title>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {travel.map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-canvas p-4">
                    <p className="text-sm text-muted">{label}</p>
                    <p className="mt-1 font-bold text-ink lowercase first-letter:uppercase">{value}</p>
                  </div>
                ))}
              </div>
              <a href={TRUST_INFO.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1 font-bold text-brand-dark hover:underline">
                {t("visitorsGuide.mapLink")} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </Row>

            <Row Icon={BedDouble} delay={0.16}>
              <Title>{t("visitorsGuide.accommodation")}</Title>
              <p className="mt-2">{t("visitorsGuide.accDetails")}</p>
              <Contact phone={after(t("visitorsGuide.phone"))} email={after(t("visitorsGuide.email"))} />
            </Row>

            <Row Icon={Soup} delay={0.24}>
              <Title>{t("visitorsGuide.prasad")}</Title>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span>{t("visitorsGuide.heldOn")}</span>
                <span className="rounded-full bg-maroon/10 px-3 py-1 text-sm font-bold text-maroon">{t("visitorsGuide.poonam")}</span>
                <span className="rounded-full bg-maroon/10 px-3 py-1 text-sm font-bold text-maroon">{t("visitorsGuide.saalgiri")}</span>
              </div>
              <p className="mt-3">{t("visitorsGuide.invite")}</p>
              <p className="mt-3 text-sm text-muted">{t("visitorsGuide.sponsor")}</p>
              <Contact phone="+91 261 2000900" email="admin@santsurat.org" />
            </Row>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitorsGuide;
