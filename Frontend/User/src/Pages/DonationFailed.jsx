import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { TRUST_INFO } from "../config/trustInfo";

const DonationFailed = () => {
  const { t } = useTranslation();
  const { reason, paymentId, from } = useLocation().state || {};

  return (
    <>
      <Header />
      <main className="bg-canvas px-4 py-16 md:py-24">
        <div className="card mx-auto max-w-xl p-8 text-center md:p-12">
          <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-blush">
            <svg className="h-10 w-10 text-brand-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 6l12 12M18 6L6 18" />
            </svg>
          </div>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight md:text-4xl">{t("donationResult.failedTitle")}</h1>
          <p className="text-body mb-4">
            {paymentId ? t("donationResult.verifyFailedDesc") : t("donationResult.failedDesc")}
          </p>
          {reason && <p className="text-sm font-medium text-brand-dark bg-blush rounded-xl px-4 py-2 mb-4">{reason}</p>}

          {paymentId && (
            <p className="text-sm text-body bg-canvas rounded-xl px-4 py-3 mb-4">
              {t("donationResult.paymentId")}: <span className="font-mono font-semibold break-all">{paymentId}</span>
            </p>
          )}
          <p className="text-sm text-muted mb-8">
            {t("donationResult.contact")}{" "}
            <a href={`mailto:${TRUST_INFO.officialEmail}`} className="font-semibold text-brand-dark underline">{TRUST_INFO.officialEmail}</a>
            {" · "}
            <a href={`tel:${TRUST_INFO.phoneSecondary.replace(/\s/g, "")}`} className="font-semibold text-brand-dark underline">{TRUST_INFO.phoneSecondary}</a>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={from || "/donation"} className="btn btn-primary">
              {t("donationResult.tryAgain")}
            </Link>
            <Link to="/" className="btn btn-outline">
              {t("donationResult.home")}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default DonationFailed;
