import React from "react";
import { useTranslation } from "react-i18next";

const AboutOldAge = () => {
  const { t } = useTranslation();
  const stats = [
    { label: t("aboutOldAge.stat1"), value: "75+" },
    { label: t("aboutOldAge.stat2"), value: "Yes" },
    { label: t("aboutOldAge.stat3"), value: "2,50,000+/Month" },
  ];

  const scrollToDonation = () => {
    const donationSection = document.getElementById("old-age-donation-form");
    if (donationSection) {
      donationSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
    <section className="w-full bg-paper pt-8 md:pt-10 pb-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className=" flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0">
            <h1 className="text-4xl md:text-5xl text-ink font-extrabold">
              {t("aboutOldAge.title")}
            </h1>
            <p className="mt-3 text-xl text-ink-2 italic max-w-[60ch]">
              {t("aboutOldAge.subtitle")}
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToDonation}
            className="inline-flex items-center justify-center min-h-12 px-10 btn-primary font-bold text-lg active:translate-y-px"
          >
            {t("aboutOldAge.donateBtn")}
          </button>
        </div>
      </div>
    </section>
    <section className="w-full bg-paper pb-16 md:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16 grid gap-10 lg:gap-16 lg:grid-cols-12 items-start">
        {/* Donate Button */}

        {/* Content Section */}
        <div className="lg:col-start-5 lg:col-span-8 min-w-0 text-ink-2 text-left border-t border-rule pt-8">

          <div className="space-y-5 text-lg leading-relaxed mb-10 max-w-[65ch]">
            <p dangerouslySetInnerHTML={{ __html: t("aboutOldAge.p1") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutOldAge.p2") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutOldAge.p3") }} />

            <h3 className="text-2xl md:text-3xl text-ink font-extrabold pt-6">{t("aboutOldAge.commitTitle")}</h3>
            <p dangerouslySetInnerHTML={{ __html: t("aboutOldAge.commit1") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutOldAge.commit2") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutOldAge.commit3") }} />

            <h3 className="text-2xl md:text-3xl text-ink font-extrabold pt-6">{t("aboutOldAge.socialTitle")}</h3>
            <p dangerouslySetInnerHTML={{ __html: t("aboutOldAge.social1") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutOldAge.social2") }} />
          </div>

          {/* Stats Table */}
          <div className="w-full max-w-[65ch] border-t border-b border-rule">
            <table className="w-full border-collapse">
              <tbody>
                {stats.map((stat, index) => (
                  <tr key={index} className="border-b border-rule last:border-b-0">
                    <td className="py-3 pr-4 text-ink-2 w-[65%] sm:w-[70%]">
                      {stat.label}
                    </td>
                    <td className="py-3 pl-4 text-ink font-bold text-right tabular-nums w-[35%] sm:w-[30%]">
                      {stat.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default AboutOldAge;
