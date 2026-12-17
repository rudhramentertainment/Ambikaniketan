import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./ui/Reveal";

// Vision (photos + real figures beside the text) then Mission (dark panel, photo with a brush splash).
// Figures are the trust's own, as in ImpactStats; do not add invented ones.

const DonateLink = () => {
  const { t } = useTranslation();
  return (
    <Link to="/donation" className="btn btn-primary mt-8 h-12 gap-2 px-7">
      {t("ui.donateNow")} <ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  );
};

const Photo = ({ src, className = "" }) => (
  <div className={`overflow-hidden rounded-[28px] bg-line ${className}`}>
    <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
  </div>
);

const Stat = ({ value, label, className = "" }) => (
  <div className={`flex flex-col justify-center rounded-[28px] border border-line bg-white p-5 sm:p-8 ${className}`}>
    <p className="text-[1.6rem] font-extrabold tracking-tight text-ink tabular-nums sm:text-4xl lg:text-5xl">{value}</p>
    <p className="mt-2 text-sm leading-snug text-muted sm:mt-3 sm:text-base">{label}</p>
  </div>
);

const Vision = () => {
  const { t } = useTranslation();
  return (
    <section className="section bg-white" aria-labelledby="vision-title">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* two staggered columns: photo over figure, figure over photo */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <div className="grid gap-4 sm:gap-6">
            <Reveal><Photo src="/photos/mandir/mandir-01-1280.webp" className="aspect-[4/5]" /></Reveal>
            <Reveal delay={0.1}><Stat value="1969" label={t("ui.impact.year")} className="sm:aspect-[4/3]" /></Reveal>
          </div>
          <div className="grid gap-4 sm:gap-6">
            <Reveal delay={0.05}><Stat value="10,000+" label={t("ui.impact.eyePatients")} className="sm:aspect-[4/3]" /></Reveal>
            <Reveal delay={0.15}><Photo src="/photos/school/school-02-1280.webp" className="aspect-[4/5]" /></Reveal>
          </div>
        </div>

        <Reveal>
          <p className="eyebrow">{t("ourVision.title")}</p>
          <h2 id="vision-title" className="mt-4 text-3xl leading-tight font-extrabold tracking-tight md:text-[2.6rem]">{t("ui.visionHeading")}</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-body">
            <p>{t("ourVision.p1")}</p>
            <p>{t("ourVision.p2")}</p>
            <p>{t("ourVision.p3")}</p>
          </div>
          <DonateLink />
        </Reveal>
      </div>
    </section>
  );
};

const Mission = () => {
  const { t } = useTranslation();
  return (
    <section className="bg-white pb-16 md:pb-24" aria-labelledby="mission-title">
      <div className="container-site">
        <div className="relative grid overflow-hidden rounded-[32px] bg-ink lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <Reveal className="relative z-10 p-8 sm:p-12 lg:py-20 lg:pr-6 lg:pl-16">
            <p className="eyebrow !text-brand">{t("ourMission.title")}</p>
            <h2 id="mission-title" className="mt-4 text-3xl leading-tight font-extrabold tracking-tight !text-white md:text-[2.6rem]">{t("ui.missionHeading")}</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-white/75">
              <p>{t("ourMission.p1")}</p>
              <p>{t("ourMission.p2")}</p>
              <p>{t("ourMission.p3")}</p>
            </div>
            <DonateLink />
          </Reveal>

          <div className="relative h-80 sm:h-[26.25rem] lg:h-full lg:min-h-[35rem]">
            {/* coral brush splash bleeding out from behind the photo's left edge */}
            <svg viewBox="0 0 300 300" className="pointer-events-none absolute top-[3%] -left-[30%] hidden w-[64%] lg:block" aria-hidden="true">
              <defs>
                <filter id="mission-brush" x="-30%" y="-30%" width="160%" height="160%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.01 0.22" numOctaves="3" seed="4" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="60" xChannelSelector="R" yChannelSelector="G" />
                </filter>
              </defs>
              <path d="M40 210 C 90 150, 170 90, 270 60 L 285 140 C 200 160, 120 200, 60 240 Z" fill="var(--color-brand)" filter="url(#mission-brush)" />
            </svg>
            <Reveal delay={0.1} className="absolute inset-0 lg:inset-y-10 lg:right-0 lg:left-0">
              <img src="/photos/eye/eye-02-1280.webp" alt="" loading="lazy" className="h-full w-full object-cover lg:rounded-l-[28px]" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

const OurMission = () => (
  <>
    <Vision />
    <Mission />
  </>
);

export default OurMission;
