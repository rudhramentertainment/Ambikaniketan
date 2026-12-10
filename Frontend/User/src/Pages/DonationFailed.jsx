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
      <main className="bg-[#fdf6ee] py-16 md:py-24 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center">
          <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
            <svg className="w-10 h-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 6l12 12M18 6L6 18" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#8D2032] mb-3">{t("donationResult.failedTitle")}</h1>
          <p className="text-gray-700 mb-4">
            {paymentId ? t("donationResult.verifyFailedDesc") : t("donationResult.failedDesc")}
          </p>
          {reason && <p className="text-sm text-red-700 bg-red-50 rounded-xl px-4 py-2 mb-4">{reason}</p>}

          {paymentId && (
            <p className="text-sm text-gray-700 bg-[#fdf6ee] rounded-xl px-4 py-3 mb-4">
              {t("donationResult.paymentId")}: <span className="font-mono font-semibold break-all">{paymentId}</span>
            </p>
          )}
          <p className="text-sm text-gray-600 mb-8">
            {t("donationResult.contact")}{" "}
            <a href={`mailto:${TRUST_INFO.officialEmail}`} className="text-[#8D2032] font-semibold underline">{TRUST_INFO.officialEmail}</a>
            {" · "}
            <a href={`tel:${TRUST_INFO.phoneSecondary.replace(/\s/g, "")}`} className="text-[#8D2032] font-semibold underline">{TRUST_INFO.phoneSecondary}</a>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={from || "/donation"} className="px-6 py-3 bg-[#8D2032] text-white font-semibold rounded-full hover:bg-[#8D2032]/90 transition-colors">
              {t("donationResult.tryAgain")}
            </Link>
            <Link to="/" className="px-6 py-3 border-2 border-[#8D2032] text-[#8D2032] font-semibold rounded-full hover:bg-[#8D2032]/5 transition-colors">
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
