import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const SiteMap = () => {
  const { t } = useTranslation();

  const linkCategories = [
  {
    title: t("policyPages.siteMap.categories.mainPages"),
    icon: (
      <svg aria-hidden="true" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    links: [
      { name: t("header.home"), path: "/" },
      { name: t("header.aboutUs"), path: "/about" },
      { name: t("header.gallery"), path: "/gallery" },
      { name: t("header.contactUs"), path: "/contact" },
      { name: t("header.live"), path: "/live" },
    ],
  },
  {
    title: t("policyPages.siteMap.categories.seva"),
    icon: (
      <svg aria-hidden="true" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    links: [
      { name: t("header.sevaItems.gaushala"), path: "/gaushala" },
      { name: t("header.sevaItems.oldAgeHome"), path: "/oldagehome" },
      { name: t("header.sevaItems.eyeHospital"), path: "/eyehospital" },
      { name: t("header.sevaItems.physiotherapy"), path: "/physiotherapy" },
    ],
  },
  {
    title: t("policyPages.siteMap.categories.donations"),
    icon: (
      <svg aria-hidden="true" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    links: [
      { name: t("footer.donations"), path: "/donation" },
      { name: t("footer.donateGaushala"), path: "/gaushaladonation" },
      { name: t("footer.donateOldAge"), path: "/oldagehomedonation" },
      { name: t("footer.donateEye"), path: "/eyehospitaldonation" },
      { name: t("footer.donatePhysio"), path: "/physiotherapydonation" },
    ],
  },
  {
    title: t("policyPages.siteMap.categories.policies"),
    icon: (
      <svg aria-hidden="true" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    links: [
      { name: t("footer.terms"), path: "/terms" },
      { name: t("footer.privacy"), path: "/privacy" },
      { name: t("footer.donationPolicy"), path: "/donation-policy" },
      { name: t("footer.siteMap"), path: "/sitemap" },
    ],
  },
];

  return (
    <>
      <Header />

      <section className="band-saffron pt-12 md:pt-16 pb-12 md:pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
          <h1 className="mb-4 text-4xl md:text-5xl font-extrabold text-white leading-tight max-w-[22ch]">
            {t("policyPages.siteMap.title")}
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-[60ch]">
            {t("policyPages.siteMap.subtitle")}
          </p>
        </div>
      </section>

      <section className="bg-paper py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
          <p className="text-ink-2 text-xl leading-relaxed mb-12 max-w-[60ch]">
            {t("policyPages.siteMap.intro")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {linkCategories.map((category, idx) => (
              <div
                key={idx}
                className=" min-w-0"
              >
                <div className="flex items-center gap-3 mb-3 text-ink">
                  <div className="text-accent" aria-hidden="true">{category.icon}</div>
                  <h2 className="font-extrabold text-2xl">{category.title}</h2>
                </div>

                <ul className="divide-y divide-rule">
                  {category.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <Link
                        to={link.path}
                        className="flex items-center min-h-11 py-2 text-base text-ink-2 hover:text-accent hover:underline underline-offset-4 decoration-1"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-rule pt-6">
            <p className="text-ink-2 text-lg">
              {t("policyPages.siteMap.contactHelpPrefix")}{" "}
              <Link to="/contact" className="text-ink font-bold underline underline-offset-4 decoration-1 hover:text-accent">
                {t("policyPages.siteMap.contactHelpLink")}
              </Link>{" "}
              {t("policyPages.siteMap.contactHelpSuffix")}
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default SiteMap;
