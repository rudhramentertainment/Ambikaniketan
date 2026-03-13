import React from 'react';
import { useTranslation } from 'react-i18next';

const AboutPhysio = () => {
  const { t } = useTranslation();
  const stats = [
    { label: t("aboutPhysio.stat1"), value: "1200+" },
    { label: t("aboutPhysio.stat2"), value: "Yes" },
    { label: t("aboutPhysio.stat3"), value: "15+" },
    { label: t("aboutPhysio.stat4"), value: "1,50,000/Month" },
  ];

  const scrollToDonation = () => {
    const donationSection = document.getElementById("physio-donation-form");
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
          {t("aboutPhysio.donateBtn")}
        </button>

        {/* Content Section */}
        <div className="w-full text-[#5A2D34] text-left">
          <h2 className="text-3xl text-[#8D2032] font-bold mb-2 uppercase tracking-tight">
            {t("aboutPhysio.title")}
          </h2>
          <p className="text-lg text-[#8D2032] font-medium mb-6 italic opacity-90">
            {t("aboutPhysio.subtitle")}
          </p>

          <div className="space-y-5 text-base leading-relaxed opacity-95 mb-8">
            <p dangerouslySetInnerHTML={{ __html: t("aboutPhysio.p1") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutPhysio.p2") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutPhysio.p3") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutPhysio.p4") }} />

            <h3 className="text-xl text-[#8D2032] font-bold pt-4">{t("aboutPhysio.futureTitle")}</h3>
            <p dangerouslySetInnerHTML={{ __html: t("aboutPhysio.future1") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutPhysio.future2") }} />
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

export default AboutPhysio;
