import React from "react";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const sections = [
  "section1", "section2", "section3", "section4",
  "section5", "section6", "section7", "section8",
];

const DonationPolicy = () => {
  const { t } = useTranslation();

  return (
    <>
      <Header />

      <section className="relative bg-gradient-to-b from-[#8D2032] to-[#6a1826] py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        <div className="relative container mx-auto px-6 md:px-12 max-w-5xl text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            {t("policyPages.donationPolicy.title")}
          </h1>
          <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto mb-4">
            {t("policyPages.donationPolicy.subtitle")}
          </p>
          <span className="inline-block bg-white/15 text-white/90 text-sm px-4 py-1.5 rounded-full backdrop-blur-sm border border-white/20">
            {t("policyPages.donationPolicy.lastUpdated")}
          </span>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-10 text-justify">
            {t("policyPages.donationPolicy.intro")}
          </p>

          <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-4 md:p-6 mb-10 flex flex-col md:flex-row items-center gap-4">
            <div className="bg-orange-500 text-white rounded-full p-3 flex-shrink-0">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div className="text-center md:text-left">
              <h3 className="font-bold text-[#8D2032] text-base md:text-lg">{t("policyPages.donationPolicy.taxExemptionTitle")}</h3>
              <p className="text-gray-600 text-sm md:text-base">
                {t("policyPages.donationPolicy.taxExemptionText")}
              </p>
            </div>
          </div>

          <div className="space-y-8 md:space-y-10">
            {sections.map((sec) => (
              <div
                key={sec}
                className="pl-4 md:pl-6 border-l-4 border-[#8D2032] rounded-sm"
              >
                <h2 className="text-lg md:text-xl font-bold text-[#8D2032] mb-3">
                  {t(`policyPages.donationPolicy.${sec}Title`)}
                </h2>
                <p className="text-gray-700 text-sm md:text-base leading-relaxed text-justify">
                  {t(`policyPages.donationPolicy.${sec}Text`)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 md:mt-16 bg-gradient-to-br from-[#8D2032] to-[#6a1826] rounded-2xl p-6 md:p-8 text-white">
            <h2 className="text-lg md:text-xl font-bold mb-4">
              {t("policyPages.donationPolicy.section8Title")}
            </h2>
            <p className="text-white/90 text-sm md:text-base leading-relaxed mb-4">
              {t("policyPages.donationPolicy.section8Text")}
            </p>
            <div className="space-y-2 text-sm md:text-base text-white/80">
              <p className="flex items-start gap-2">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{t("policyPages.donationPolicy.contactAddress")}</span>
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{t("policyPages.donationPolicy.contactEmail")}</span>
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{t("policyPages.donationPolicy.contactPhone")}</span>
              </p>
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <img src="/decoration.png" alt="decoration" className="h-6 md:h-8 opacity-60" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default DonationPolicy;
