import React from "react";
import { useTranslation } from "react-i18next";
import { Clock, MapPinned, BedDouble, Soup, ArrowUpRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { TRUST_INFO } from "../config/trustInfo";
import Reveal from "./ui/Reveal";

// Visitors' guide: four always-visible cards (was an accordion). Copy unchanged.
const VisitorsGuide = () => {
  const { t } = useTranslation();

  const cards = [
    {
      id: "daily",
      Icon: Clock,
      title: t("visitorsGuide.dailyActivity"),
      body: (
        <>
          <ul className="space-y-2">
            {["morningAarti", "eveningAarti", "bhog", "timings"].map((k) => (
              <li key={k} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-maroon" aria-hidden="true" />
                {t(`visitorsGuide.${k}`)}
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-line pt-4 text-sm text-muted italic">{t("visitorsGuide.traditions")}</p>
        </>
      ),
    },
    {
      id: "reach",
      Icon: MapPinned,
      title: t("visitorsGuide.howToReach"),
      body: (
        <>
          <p>{t("visitorsGuide.railway")}</p>
          <p className="mt-2">{t("visitorsGuide.airport")}</p>
          <a href={TRUST_INFO.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 font-bold text-brand-dark hover:underline">
            {t("visitorsGuide.mapLink")} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </>
      ),
    },
    {
      id: "accommodation",
      Icon: BedDouble,
      title: t("visitorsGuide.accommodation"),
      body: (
        <>
          <p>{t("visitorsGuide.accDetails")}</p>
          <div className="mt-4 rounded-xl bg-canvas p-4 font-semibold text-ink">
            <p>{t("visitorsGuide.phone")}</p>
            <p>{t("visitorsGuide.email")}</p>
          </div>
        </>
      ),
    },
    {
      id: "prasad",
      Icon: Soup,
      title: t("visitorsGuide.prasad"),
      body: (
        <>
          <p>{t("visitorsGuide.heldOn")}</p>
          <p className="mt-2 flex flex-wrap gap-2">
            <span className="rounded-full bg-maroon/10 px-3 py-1 text-sm font-bold text-maroon">{t("visitorsGuide.poonam")}</span>
            <span className="rounded-full bg-maroon/10 px-3 py-1 text-sm font-bold text-maroon">{t("visitorsGuide.saalgiri")}</span>
          </p>
          <p className="mt-4">{t("visitorsGuide.invite")}</p>
          <div className="mt-4 rounded-xl bg-canvas p-4 text-sm">
            <p>{t("visitorsGuide.sponsor")}</p>
            <p className="mt-1 font-bold text-ink">+91 261 2000900</p>
            <p className="font-semibold text-ink">admin@santsurat.org</p>
          </div>
        </>
      ),
    },
  ];

  return (
    <section className="section bg-white" aria-labelledby="visit-title">
      <div className="container-site">
        <SectionHeading eyebrow={t("ui.visitEyebrow")} title={<span id="visit-title">{t("visitorsGuide.title")}</span>} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {cards.map(({ id, Icon, title, body }, k) => (
            <Reveal as="article" key={id} delay={(k % 2) * 0.08} className="card p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-brand-dark">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="text-base font-extrabold tracking-wide uppercase">{title}</h3>
              </div>
              <div className="mt-5 text-[15px] leading-relaxed text-body">{body}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisitorsGuide;
