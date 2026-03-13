import React from 'react';
import { useTranslation } from 'react-i18next';

const AboutEyeHospital = () => {
  const { t } = useTranslation();
  const stats = [
    { label: t("aboutEyeHospital.stat1"), value: "10,000+" },
    { label: t("aboutEyeHospital.stat2"), value: "1,500+" },
    { label: t("aboutEyeHospital.stat3"), value: "" },
    { label: t("aboutEyeHospital.stat4"), value: "" },
  ];

  const scrollToDonation = () => {
    const donationSection = document.getElementById("eyehospital-donation-form");
    if (donationSection) {
      donationSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-white pb-16 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Donate Button */}
        <button
          onClick={scrollToDonation}
          className="bg-[#FF9100] hover:bg-[#E68200] text-white font-bold py-4 px-16 rounded-2xl text-xl shadow-md transition-all mb-12 uppercase tracking-wide"
        >
          {t("aboutEyeHospital.donateBtn")}
        </button>

        {/* Content Section */}
        <div className="w-full text-[#5A2D34] text-left">
          <h2 className="text-3xl text-[#8D2032] font-bold mb-2 uppercase tracking-tight">
            {t("aboutEyeHospital.title")}
          </h2>
          <p className="text-lg text-[#8D2032] font-medium mb-6 italic opacity-90">
            {t("aboutEyeHospital.subtitle")}
          </p>

          <div className="space-y-5 text-base leading-relaxed opacity-95 mb-8">
            <p dangerouslySetInnerHTML={{ __html: t("aboutEyeHospital.p1") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutEyeHospital.p2") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutEyeHospital.p3") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutEyeHospital.p4") }} />

            <h3 className="text-xl text-[#8D2032] font-bold pt-4">{t("aboutEyeHospital.visionTitle")}</h3>
            <p dangerouslySetInnerHTML={{ __html: t("aboutEyeHospital.visionP1") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutEyeHospital.visionP2") }} />
          </div>

          {/* Stats Table */}
          <div className="w-full border border-[#D9A7A7] rounded-sm overflow-hidden">
            <table className="w-full border-collapse">
              <tbody>
                {stats.map((stat, index) => (
                  <tr key={index} className="border-b border-[#D9A7A7] last:border-b-0">
                    <td className="py-2 px-4 text-[#5A2D34] font-medium border-r border-[#D9A7A7] w-[65%] sm:w-[70%]">
                      {stat.label}
                    </td>
                    <td className="py-2 px-4 text-[#5A2D34] text-center w-[35%] sm:w-[30%]">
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
  );
};

export default AboutEyeHospital;
