import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { BedDouble, Soup, Phone, Mail, Navigation, TrainFront, Plane } from "lucide-react";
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

const Info = ({ Icon, title, children, phone, email }) => (
  <article className="flex flex-col p-5 text-base leading-relaxed text-body sm:p-8">
    <div className="flex items-center gap-3">
      <Icon size={24} className="shrink-0 text-brand-dark" aria-hidden="true" />
      <Title>{title}</Title>
    </div>
    <div className="mt-3 mb-auto space-y-2">{children}</div>
    <Contact phone={phone} email={email} />
  </article>
);

// Where visitors arrive; picking one draws its route on the map.
const STARTS = [
  { key: "railway", Icon: TrainFront, place: "Surat+Railway+Station,+Surat,+Gujarat" },
  { key: "airport", Icon: Plane, place: "Surat+International+Airport,+Surat,+Gujarat" },
];

const VisitorsGuide = () => {
  const { t, i18n } = useTranslation();
  const [from, setFrom] = useState(""); // "" = just the temple, otherwise a STARTS place
  const [, openValue] = split(t("visitorsGuide.timings"));
  const slots = openValue.split(/\s[–-]\s/); // "7 AM TO 1 PM – 3 PM TO 10 PM" → two sessions
  const schedule = ["morningAarti", "bhog", "eveningAarti"].map((k) => split(t(`visitorsGuide.${k}`)));
  const lang = (i18n.resolvedLanguage || i18n.language || "en").slice(0, 2);
  const mapView = from ? `saddr=${from}&daddr=${TRUST_INFO.mapQuery}` : `${TRUST_INFO.mapUrl.split("?")[1]}&z=15`;

  return (
    <section className="section bg-canvas" aria-labelledby="visit-title">
      <div className="container-site">
        <SectionHeading eyebrow={t("ui.visitEyebrow")} title={<span id="visit-title">{t("visitorsGuide.title")}</span>} />

        <div className="mt-12 grid gap-6 lg:grid-cols-[5fr_7fr]">
          {/* temple timings on the sanctum photo: the sharp photo melts into a blurred copy of itself, which carries the text */}
          <Reveal as="article" className="relative isolate flex min-h-[37.5rem] flex-col justify-end overflow-hidden rounded-[24px] bg-[#5c3420] p-5 text-white sm:p-8">
            <img src="/photos/hero/sanctum-1920.webp" alt="" loading="lazy" className="absolute inset-x-0 -top-[12%] -z-10 h-[140%] w-full scale-x-125 object-cover blur-2xl brightness-[0.58] saturate-125" />
            <img
              src="/photos/hero/sanctum-1920.webp"
              alt=""
              loading="lazy"
              className="absolute inset-x-0 -top-[18%] -z-10 h-[104%] w-full object-cover object-[49%_50%] [mask-image:linear-gradient(to_bottom,black_66%,transparent_82%)]"
            />
            <h3 className="text-3xl font-extrabold tracking-tight !text-white sm:text-4xl">{t("visitorsGuide.dailyActivity")}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-lg font-bold whitespace-nowrap sm:text-xl">
              {slots.map((slot) => (
                <li key={slot}>{slot.replace(" TO ", " to ")}</li>
              ))}
            </ul>
            <dl className="mt-5 grid grid-cols-3 gap-2 border-t sm:gap-4 border-white/25 pt-5">
              {schedule.map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="text-sm text-white/85">{label}</dt>
                  <dd className="text-[0.9375rem] font-bold whitespace-nowrap sm:text-lg">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* live Google map */}
          <Reveal as="article" delay={0.08} className="flex flex-col overflow-hidden rounded-[24px] border border-line bg-white">
            <iframe
              key={mapView}
              title={`Google Maps: ${t("contactPage.trustName")}`}
              src={`https://maps.google.com/maps?${mapView}&hl=${lang}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block min-h-[20rem] w-full flex-1 border-0 bg-line"
            />
            <div className="p-5 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Title>{t("visitorsGuide.howToReach")}</Title>
                  <p className="mt-1 text-base text-muted">{t("contactPage.address")}</p>
                </div>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${TRUST_INFO.mapQuery}${from && `&origin=${from}`}`} target="_blank" rel="noopener noreferrer" className="btn btn-dark shrink-0">
                  <Navigation size={18} aria-hidden="true" /> {t("ui.footer.getDirections")}
                </a>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {STARTS.map(({ key, Icon, place }) => {
                  const [label, value] = split(t(`visitorsGuide.${key}`));
                  const [name, distance] = value.replace(")", "").split(" (");
                  const on = from === place;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setFrom(on ? "" : place)}
                      className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors ${on ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink"}`}
                    >
                      <Icon size={22} className={`shrink-0 ${on ? "" : "text-brand-dark"}`} aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className={`block text-sm ${on ? "text-white/80" : "text-muted"}`}>{label}</span>
                        <span className="block leading-snug font-bold">{name}</span>
                      </span>
                      <span className="shrink-0 font-bold">{distance}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6 grid divide-y divide-line rounded-[24px] border border-line bg-white lg:grid-cols-[5fr_7fr] lg:divide-x lg:divide-y-0">
          <Info Icon={BedDouble} title={t("visitorsGuide.accommodation")} phone={after(t("visitorsGuide.phone"))} email={after(t("visitorsGuide.email"))}>
            <p>{t("visitorsGuide.accDetails")}</p>
          </Info>
          <Info Icon={Soup} title={t("visitorsGuide.prasad")} phone="+91 261 2000900" email="admin@santsurat.org">
            <p>{t("visitorsGuide.heldOn")} <strong className="text-ink">{t("visitorsGuide.poonam")}, {t("visitorsGuide.saalgiri")}</strong></p>
            <p>{t("visitorsGuide.invite")}</p>
            <p className="text-muted">{t("visitorsGuide.sponsor")}</p>
          </Info>
        </Reveal>
      </div>
    </section>
  );
};

export default VisitorsGuide;
