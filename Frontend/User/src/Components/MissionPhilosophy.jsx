import React from "react";
import { useTranslation } from "react-i18next";

const MissionPhilosophy = () => {
  const { t } = useTranslation();
  return (
    <section className="bg-paper text-ink py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <h2 className=" mb-10 text-3xl md:text-4xl font-extrabold">
          {t("missionPhilosophy.heading")}
        </h2>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7 min-w-0 space-y-5 text-lg text-ink-2 leading-relaxed max-w-[65ch]">
            <h3 className="text-2xl md:text-3xl font-extrabold text-ink">{t("missionPhilosophy.subtitle")}</h3>
            <p>{t("missionPhilosophy.text1")}</p>
            <p>{t("missionPhilosophy.text2")}</p>
            <p>{t("missionPhilosophy.text3")}</p>
          </div>

          <div className="lg:col-span-5 min-w-0 aspect-[4/5] overflow-hidden rounded-2xl bg-paper-3">
            <img
              src="/Baa/1995 Bhartimaiya Murti Pranpratishtha76.jpg"
              alt="Pujya Bharti Maiya"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionPhilosophy;
