import React from "react";
import { useTranslation } from "react-i18next";
import SevaAbout from "./ui/SevaAbout";

const AboutEyeHospital = () => {
  const { t } = useTranslation();
  const blocks = [
    { html: t("aboutEyeHospital.p1") },
    { html: t("aboutEyeHospital.p2") },
    { html: t("aboutEyeHospital.p3") },
    { html: t("aboutEyeHospital.p4") },
    { h: t("aboutEyeHospital.visionTitle") },
    { html: t("aboutEyeHospital.visionP1") },
    { html: t("aboutEyeHospital.visionP2") },
  ];
  // Figures as previously published on this page.
  const stats = [
    { label: t("aboutEyeHospital.stat1"), value: "10,000+" },
    { label: t("aboutEyeHospital.stat2"), value: "1,500+" },
  ];
  return <SevaAbout blocks={blocks} stats={stats} donate="#eyehospital-donation-form" />;
};

export default AboutEyeHospital;
