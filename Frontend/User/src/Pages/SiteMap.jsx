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
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

      <section className="relative bg-gradient-to-b from-[#8D2032] to-[#6a1826] py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        <div className="relative container mx-auto px-6 md:px-12 max-w-5xl text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            {t("policyPages.siteMap.title")}
          </h1>
          <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto">
            {t("policyPages.siteMap.subtitle")}
          </p>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-10 text-center max-w-3xl mx-auto">
            {t("policyPages.siteMap.intro")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {linkCategories.map((category, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="bg-gradient-to-r from-[#8D2032] to-[#6a1826] p-4 text-white flex items-center gap-3">
                  <div className="text-orange-300">{category.icon}</div>
                  <h2 className="font-bold text-base md:text-lg">{category.title}</h2>
                </div>

                <ul className="p-4 space-y-1">
                  {category.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <Link
                        to={link.path}
                        className="block px-3 py-2.5 text-sm md:text-base text-gray-700 rounded-lg hover:bg-orange-50 hover:text-[#8D2032] hover:font-semibold transition-all duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
            <p className="text-gray-500 text-sm">
              {t("policyPages.siteMap.contactHelpPrefix")}{" "}
              <Link to="/contact" className="text-[#8D2032] font-semibold hover:underline">
                {t("policyPages.siteMap.contactHelpLink")}
              </Link>{" "}
              {t("policyPages.siteMap.contactHelpSuffix")}
            </p>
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

export default SiteMap;
