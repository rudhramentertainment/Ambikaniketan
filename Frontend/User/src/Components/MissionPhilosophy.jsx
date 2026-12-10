import React from "react";
import { useTranslation } from "react-i18next";

const MissionPhilosophy = () => {
  const { t } = useTranslation();
  return (
    <section className="section bg-white">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow mb-3">{t("ui.legacyEyebrow")}</p>
          <h2 className="h-section">{t("missionPhilosophy.heading")}</h2>
          <h3 className="mt-6 text-lg font-bold text-maroon">{t("missionPhilosophy.subtitle")}</h3>
          <div className="prose-seva mt-4">
            <p>{t("missionPhilosophy.text1")}</p>
            <p>{t("missionPhilosophy.text2")}</p>
            <p>{t("missionPhilosophy.text3")}</p>
          </div>
        </div>
        <img src="/Baa/1995 Bhartimaiya Murti Pranpratishtha76.jpg" alt={t("aboutPage.pujyaTitle")} loading="lazy" className="aspect-[4/3] w-full rounded-[24px] object-cover shadow-[var(--shadow-lift)]" />
      </div>
    </section>
  );
};

export default MissionPhilosophy;
