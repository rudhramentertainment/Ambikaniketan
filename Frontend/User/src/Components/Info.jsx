import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, MessageCircle } from "lucide-react";
import { TRUST_INFO } from "../config/trustInfo";
import Reveal from "./ui/Reveal";
import { PHOTOS } from "../config/photos";

// Home "About / Legacy": temple, Pujya Bharti Maiya and the trust (copy unchanged from the old About block).
const Info = () => {
  const { t } = useTranslation();
  return (
    <section className="section bg-white" aria-labelledby="legacy-title">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative pb-10 sm:pr-10">
          <img src="/bgtemple.png" alt={t("info.templeTitle")} className="aspect-[4/3] w-full rounded-[24px] object-cover shadow-[var(--shadow-lift)]" loading="lazy" />
          <figure className="absolute right-0 bottom-0 w-[44%] max-w-[240px] overflow-hidden rounded-[20px] border-4 border-white bg-white shadow-[var(--shadow-lift)]">
            <img src="/bhartimaiya.png" alt={t("info.bhartiTitle")} className="aspect-[4/5] w-full object-cover object-top" loading="lazy" />
          </figure>
          <div className="absolute top-5 left-5 rounded-2xl bg-white/95 px-4 py-3 shadow-[var(--shadow-card)]">
            <p className="text-xs font-semibold text-muted">{t("ui.builtIn")}</p>
            <p className="text-2xl font-extrabold text-maroon">1969</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow mb-3">{t("ui.legacyEyebrow")}</p>
          <h2 id="legacy-title" className="h-section">{t("ui.legacyTitle")}</h2>
          <h3 className="mt-8 text-lg font-bold">{t("info.templeTitle")}</h3>
          <p className="mt-2 leading-relaxed text-body">{t("info.templeText1")}</p>
          <h3 className="mt-6 text-lg font-bold">{t("info.bhartiTitle")}</h3>
          <p className="mt-2 leading-relaxed text-body">{t("info.bhartiText1")}</p>
          <p className="mt-3 leading-relaxed text-body">{t("info.bhartiText2")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/about" className="btn btn-dark">
              {t("ui.readStory")} <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/donation" className="btn btn-outline">{t("ui.donateNow")}</Link>
          </div>
        </Reveal>
      </div>

      {/* The trust */}
      <div className="container-site mt-20 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <h3 className="text-2xl font-extrabold tracking-tight md:text-3xl">{t("info.trustTitle")}</h3>
          <div className="prose-seva mt-5">
            <p>{t("info.trustText1")}</p>
            <p>{t("info.trustText2")}</p>
            <p>{t("info.trustText3")}</p>
            <p>{t("info.trustText4")}</p>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <img src={PHOTOS.team.src} srcSet={PHOTOS.team.srcSet} sizes="(min-width: 1024px) 40vw, 100vw" alt={t("info.trustTitle")} className="aspect-[16/10] w-full rounded-[24px] object-cover" loading="lazy" />
          <div className="rounded-[20px] bg-blush p-6">
            <p className="font-semibold leading-relaxed text-ink">{t("info.trustCta")}</p>
            <a href={`https://wa.me/${TRUST_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm mt-4">
              <MessageCircle size={16} aria-hidden="true" /> {t("ui.whatsapp")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Info;
