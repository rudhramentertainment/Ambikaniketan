import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronRight, HeartHandshake } from "lucide-react";
import PhotoSlider from "./PhotoSlider";
import CampaignProgress from "./CampaignProgress";

// Top of every seva page: copy + donate action on one side, photo slider on the other.
// `donate` is an in-page anchor ("#gaushala-donation-form") or a route ("/schooldonation").
const SevaHero = ({ title, subtitle, slides, donate, campaign }) => {
  const { t } = useTranslation();
  const btn = (
    <>
      <HeartHandshake size={20} aria-hidden="true" /> {t("ui.donateNow")}
    </>
  );

  return (
    <section className="bg-white">
      <div className="container-site grid items-center gap-10 py-10 md:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="animate-fade-up">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <li><Link to="/" className="hover:text-ink">{t("header.home")}</Link></li>
              <li className="flex items-center gap-1.5"><ChevronRight size={14} aria-hidden="true" /> {t("header.seva")}</li>
              <li className="flex items-center gap-1.5">
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page" className="font-semibold text-ink">{title}</span>
              </li>
            </ol>
          </nav>
          <p className="eyebrow mb-3">{t("ui.sevaEyebrow")}</p>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">{title}</h1>
          {subtitle && <p className="lead mt-5 max-w-xl">{subtitle}</p>}
          {campaign && <CampaignProgress id={campaign} title={title} className="card mt-7 max-w-xl p-5 sm:p-6" />}
          <div className="mt-8 flex flex-wrap gap-3">
            {donate.startsWith("#") ? (
              <a href={donate} className="btn btn-primary btn-lg">{btn}</a>
            ) : (
              <Link to={donate} className="btn btn-primary btn-lg">{btn}</Link>
            )}
            <Link to="/contact" className="btn btn-outline btn-lg">{t("header.contactUs")}</Link>
          </div>
        </div>
        <PhotoSlider slides={slides} alt={title} className="aspect-[4/3] w-full" autoplay={3000} />
      </div>
    </section>
  );
};

export default SevaHero;
