import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HeartHandshake, ShieldCheck } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { PHOTOS } from "../config/photos";
import CampaignProgress from "./ui/CampaignProgress";

export const useSevaItems = () => {
  const { t } = useTranslation();
  const c = (k) => t(`charitableSection.cards.${k}`);
  return [
    { id: "oldAgeHome", title: t("sevaCards.oldAgeHome"), photo: PHOTOS.oldage[0], tag: c("oldAgeTag"), desc: c("oldAgeDesc"), link: "/oldagehome", donateLink: "/oldagehomedonation" },
    { id: "eyeHospital", title: t("sevaCards.eyeHospital"), photo: PHOTOS.eye[0], tag: c("eyeTag"), desc: c("eyeDesc"), link: "/eyehospital", donateLink: "/eyehospitaldonation" },
    { id: "physiotherapy", title: t("sevaCards.physiotherapy"), photo: PHOTOS.physio[1], tag: c("physioTag"), desc: c("physioDesc"), link: "/physiotherapy", donateLink: "/physiotherapydonation" },
    { id: "gaushala", title: t("sevaCards.gaushala"), photo: PHOTOS.gaushala[1], tag: c("gaushalaTag"), desc: c("gaushalaDesc"), link: "/gaushala", donateLink: "/gaushaladonation" },
    { id: "school", title: t("sevaCards.school"), photo: PHOTOS.school[4], tag: c("schoolTag"), desc: c("schoolDesc"), link: "/school", donateLink: "/schooldonation" },
    { id: "nursing", title: t("sevaCards.nursing"), photo: PHOTOS.nursing[3], tag: c("nursingTag"), desc: c("nursingDesc"), link: "/nursinghospital", donateLink: "/nursinghospitaldonation" },
  ];
};

// Homepage seva card: photo, title, two lines, campaign progress (goal / raised / donors), Donate Monthly and Donate Now; the rest of the card links to the seva page.
export const SevaCard = ({ item }) => {
  const { t } = useTranslation();
  return (
    <article className="group relative flex h-full flex-col rounded-[20px] bg-white p-3 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-lift)] sm:p-4">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-line">
        <img src={item.photo.src} srcSet={item.photo.srcSet} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute top-0 right-0 flex items-center gap-1.5 rounded-bl-2xl bg-brand px-3 py-1.5 text-sm font-bold text-white"><ShieldCheck size={16} aria-hidden="true" />{t("ui.taxBenefit")}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col px-1 pt-5">
        <h3 className="text-lg leading-snug font-bold tracking-tight sm:text-xl">
          {/* the whole card is the link target */}
          <Link to={item.link} className="after:absolute after:inset-0 after:rounded-[20px] hover:text-brand-dark">{item.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-base leading-relaxed text-muted">{item.desc}</p>
        <CampaignProgress id={item.id} title={item.title} className="mt-5" />
        <div className="min-h-5 flex-1" />
        {/* z-10 lifts the buttons above the card-wide link */}
        <div className="relative z-10 mt-auto flex gap-3 border-t border-line pt-4">
          {/* shortcut: the donation pages have no monthly option yet, so ?plan=monthly is ignored; wire it up when recurring payments exist */}
          <Link to={`${item.donateLink}?plan=monthly`} className="btn btn-dark btn-sm h-11 flex-1 px-3">{t("ui.donateMonthly")}</Link>
          <Link to={item.donateLink} className="btn btn-primary btn-sm h-11 flex-1 px-3">{t("ui.donateNow")}</Link>
        </div>
      </div>
    </article>
  );
};

const Seva = () => {
  const { t } = useTranslation();
  const items = useSevaItems();

  return (
    <section id="seva" className="section bg-canvas" aria-labelledby="seva-title">
      <div className="container-site">
        <SectionHeading eyebrow={t("ui.sevaEyebrow")} title={<span id="seva-title">{t("charitableSection.title")}</span>} lead={t("charitableSection.subtitle")} />

        {/* Temple seva: featured */}
        <Reveal as="article" className="card mt-12 grid overflow-hidden md:grid-cols-2">
          <img
            src="/photos/hero/drone-1080.webp"
            srcSet="/photos/hero/drone-1080.webp 1080w, /photos/hero/drone-1920.webp 1920w"
            sizes="(min-width: 768px) 50vw, 100vw"
            alt=""
            loading="lazy"
            className="aspect-[4/3] h-full w-full object-cover object-[42%_50%] md:aspect-auto"
          />
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <span className="self-start rounded-full bg-maroon/10 px-3 py-1 text-xs font-bold text-maroon">{t("ui.templeBadge")}</span>
            <h3 className="mt-4 text-2xl font-extrabold tracking-tight md:text-3xl">{t("ui.templeSeva")}</h3>
            <p className="mt-3 leading-relaxed text-muted">{t("ui.templeSevaDesc")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/donation" className="btn btn-primary">
                <HeartHandshake size={18} aria-hidden="true" /> {t("charitableSection.supportBtn")}
              </Link>
              <Link to="/about" className="btn btn-outline">{t("charitableSection.learnMore")}</Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {items.map((item, k) => (
            <Reveal key={item.id} delay={(k % 3) * 0.08} className="h-full">
              <SevaCard item={item} />
            </Reveal>
          ))}
        </div>

        {/* Non-discrimination commitment: solid brand card, stepped squares bleeding off both edges. */}
        <Reveal className="relative isolate mt-12 flex flex-col items-center overflow-hidden rounded-[24px] bg-brand-dark px-6 py-12 text-center text-white sm:px-16 sm:py-16">
          {["left-0 -translate-x-1/2", "right-0 translate-x-1/2"].map((side) => (
            <div key={side} className={`pointer-events-none absolute top-1/2 -z-10 -translate-y-1/2 scale-[0.55] sm:scale-100 ${side}`} aria-hidden="true">
              {[300, 256, 212, 168, 124, 80].map((size) => (
                <span
                  key={size}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white/[0.08]"
                  style={{ width: size, height: size }}
                />
              ))}
            </div>
          ))}
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-white/90">
            <ShieldCheck size={16} aria-hidden="true" /> {t("charitableSection.equalOpportunityGuarantee")}
          </p>
          <h3 className="mt-3 text-2xl font-extrabold !text-white sm:text-4xl">{t("charitableSection.servingHumanity")}</h3>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90">{t("charitableSection.nonDiscriminationBanner")}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link to="/non-discrimination-policy" className="btn btn-light">{t("charitableSection.readPolicy")}</Link>
            <Link to="/gallery" className="btn btn-ghost-light">{t("charitableSection.viewAllMedia")}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Seva;
