import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HeartHandshake, ShieldCheck } from "lucide-react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { PHOTOS } from "../config/photos";
import CampaignProgress from "./ui/CampaignProgress";

export const useSevaItems = () => {
  const { t } = useTranslation();
  const c = (k) => t(`charitableSection.cards.${k}`);
  return [
    { id: "oldAgeHome", title: t("sevaCards.oldAgeHome"), photo: PHOTOS.oldage[0], badge: c("oldAgeBadge"), tag: c("oldAgeTag"), desc: c("oldAgeDesc"), link: "/oldagehome", donateLink: "/oldagehomedonation" },
    { id: "eyeHospital", title: t("sevaCards.eyeHospital"), photo: PHOTOS.eye[0], badge: c("eyeBadge"), tag: c("eyeTag"), desc: c("eyeDesc"), link: "/eyehospital", donateLink: "/eyehospitaldonation" },
    { id: "physiotherapy", title: t("sevaCards.physiotherapy"), photo: PHOTOS.physio[1], badge: c("physioBadge"), tag: c("physioTag"), desc: c("physioDesc"), link: "/physiotherapy", donateLink: "/physiotherapydonation" },
    { id: "gaushala", title: t("sevaCards.gaushala"), photo: PHOTOS.gaushala[1], badge: c("gaushalaBadge"), tag: c("gaushalaTag"), desc: c("gaushalaDesc"), link: "/gaushala", donateLink: "/gaushaladonation" },
    { id: "school", title: t("sevaCards.school"), photo: PHOTOS.school[4], badge: c("schoolBadge"), tag: c("schoolTag"), desc: c("schoolDesc"), link: "/school", donateLink: "/schooldonation" },
    { id: "nursing", title: t("sevaCards.nursing"), photo: PHOTOS.nursing[3], badge: c("nursingBadge"), tag: c("nursingTag"), desc: c("nursingDesc"), link: "/nursinghospital", donateLink: "/nursinghospitaldonation" },
  ];
};

// Campaign-style seva card: photo with category badge, title, progress bar, goal/raised/donors, share + donate.
export const SevaCard = ({ item }) => {
  const { t } = useTranslation();
  const pageUrl = encodeURIComponent(`${window.location.origin}${item.link}`);
  const shares = [
    { label: "Facebook", Icon: FaFacebookF, href: `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}` },
    { label: "LinkedIn", Icon: FaLinkedinIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}` },
    { label: "X", Icon: FaXTwitter, href: `https://twitter.com/intent/tweet?url=${pageUrl}&text=${encodeURIComponent(item.title)}` },
  ];

  return (
    <article className="group flex h-full flex-col rounded-[24px] bg-white p-4 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-lift)] sm:p-5">
      <Link to={item.link} className="relative block aspect-[16/10] overflow-hidden rounded-[18px] bg-line" tabIndex={-1} aria-hidden="true">
        <img src={item.photo.src} srcSet={item.photo.srcSet} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute top-0 right-0 rounded-bl-2xl rounded-tr-[18px] bg-brand px-4 py-2 text-sm font-bold text-white">{item.badge}</span>
      </Link>

      <h3 className="mt-5 text-xl leading-snug font-bold tracking-tight sm:text-[1.35rem]">
        <Link to={item.link} className="hover:text-brand-dark">{item.title}</Link>
      </h3>

      <CampaignProgress id={item.id} title={item.title} className="mt-5" />

      <div className="flex-1" />
      <div className="mt-5 flex items-center gap-2 border-t border-line pt-5">
        {shares.map(({ label, Icon, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t("ui.campaign.shareOn")} ${label}`}
            className="grid h-11 w-11 place-items-center rounded-xl border border-line text-ink transition-colors hover:border-ink"
          >
            <Icon size={17} aria-hidden="true" />
          </a>
        ))}
        <Link to={item.donateLink} className="btn ml-auto h-12 rounded-xl bg-brand px-5 text-white shadow-[0_5px_0_var(--color-ink)] transition-[transform,box-shadow] hover:translate-y-[2px] hover:shadow-[0_3px_0_var(--color-ink)] sm:px-7">
          {t("ui.donateNow")}
        </Link>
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
          <img src={PHOTOS.mandir[0].src} srcSet={PHOTOS.mandir[0].srcSet} sizes="(min-width: 768px) 50vw, 100vw" alt="" loading="lazy" className="aspect-[4/3] h-full w-full object-cover md:aspect-auto" />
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

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, k) => (
            <Reveal key={item.id} delay={(k % 3) * 0.08} className="h-full">
              <SevaCard item={item} />
            </Reveal>
          ))}
        </div>

        {/* Non-discrimination commitment */}
        <Reveal className="mt-12 flex flex-col gap-6 rounded-[24px] bg-ink p-6 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-brand uppercase">
              <ShieldCheck size={16} aria-hidden="true" /> {t("charitableSection.equalOpportunityGuarantee")}
            </p>
            <h3 className="mt-3 text-xl font-extrabold !text-white sm:text-2xl">{t("charitableSection.servingHumanity")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-[15px]">{t("charitableSection.nonDiscriminationBanner")}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link to="/non-discrimination-policy" className="btn btn-light">{t("charitableSection.readPolicy")}</Link>
            <Link to="/gallery" className="btn btn-ghost-light">{t("charitableSection.viewAllMedia")}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Seva;
