import React from "react";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { TRUST_INFO } from "../config/trustInfo";

const sections = Array.from({ length: 14 }, (_, i) => `section${i + 1}`);

const PrivacyPolicy = () => {
  const { t } = useTranslation();

  return (
    <>
      <Header />

      <section className="band-saffron pt-12 md:pt-16 pb-12 md:pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
          <h1 className="mb-4 text-4xl md:text-5xl font-extrabold text-white leading-tight max-w-[22ch]">
            {t("policyPages.privacy.title")}
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-[60ch] mb-4">
            {t("policyPages.privacy.subtitle")}
          </p>
          <span className="block text-sm text-white/80">
            {t("policyPages.privacy.lastUpdated")}
          </span>
        </div>
      </section>

      <section className="bg-paper py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16 *:max-w-3xl">
          <p className="text-ink-2 text-xl leading-relaxed mb-12">
            {t("policyPages.privacy.intro")}
          </p>

          <div className="space-y-8 md:space-y-10">
            {sections.map((sec) => (
              <div
                key={sec}
                className="border-t border-rule pt-6"
              >
                <h2 className="text-2xl md:text-3xl font-extrabold text-ink mb-3">
                  {t(`policyPages.privacy.${sec}Title`)}
                </h2>
                <p className="text-ink-2 text-lg leading-relaxed">
                  {t(`policyPages.privacy.${sec}Text`)}
                </p>
              </div>
            ))}
          </div>

          <div id="grievance" className="mt-12 md:mt-16 band-saffron rounded-2xl p-6 md:p-10 text-paper scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">
              {t("policyPages.privacy.grievanceTitle")}
            </h2>
            <p className="text-paper/85 text-lg leading-relaxed mb-6">
              {t("policyPages.privacy.grievanceText")}
            </p>
            {TRUST_INFO.grievanceOfficer.name && (
              <p className="text-lg font-bold mb-3">{TRUST_INFO.grievanceOfficer.name}</p>
            )}
            <div className="space-y-3 text-base text-paper/85">
              <p className="flex items-start gap-2">
                <svg aria-hidden="true" className="w-5 h-5 mt-0.5 flex-shrink-0 text-paper/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{t("policyPages.privacy.contactAddress")}</span>
              </p>
              <p className="flex items-center gap-2">
                <svg aria-hidden="true" className="w-5 h-5 flex-shrink-0 text-paper/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href={`mailto:${TRUST_INFO.grievanceOfficer.email}`} className="underline underline-offset-4">{TRUST_INFO.grievanceOfficer.email}</a>
              </p>
              <p className="flex items-center gap-2">
                <svg aria-hidden="true" className="w-5 h-5 flex-shrink-0 text-paper/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{t("policyPages.privacy.contactPhone")}</span>
              </p>
            </div>
            <p className="mt-6 text-paper/85 text-base leading-relaxed">
              {t("policyPages.privacy.boardText")}
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;
