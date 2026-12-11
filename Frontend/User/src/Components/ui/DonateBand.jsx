import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HeartHandshake, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

// One donation call on the homepage; the full form lives on /donation.
const DonateBand = () => {
  const { t } = useTranslation();
  return (
    <section className="section bg-white" aria-labelledby="donate-title">
      <Reveal className="container-site">
        <div className="grid items-center gap-8 rounded-[24px] bg-blush px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow">{t("ui.donateEyebrow")}</p>
            <h2 id="donate-title" className="h-section mt-3">{t("helpUs.heading")}</h2>
            <p className="lead mt-4 max-w-prose">{t("helpUs.subText")}</p>
          </div>
          <div className="flex flex-col gap-4 lg:items-start">
            <Link to="/donation" className="btn btn-primary btn-lg w-full sm:w-auto">
              <HeartHandshake size={20} aria-hidden="true" /> {t("ui.donateNow")}
            </Link>
            <p className="inline-flex items-center gap-2 text-sm text-body">
              <ShieldCheck size={18} className="shrink-0 text-brand-dark" aria-hidden="true" /> {t("helpUs.securePayment")}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default DonateBand;
