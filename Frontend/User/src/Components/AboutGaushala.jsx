import React from "react";
import { useTranslation } from "react-i18next";
import SevaAbout from "./ui/SevaAbout";

const AboutGaushala = () => {
  const { t } = useTranslation();
  const blocks = [
    { text: t("aboutGaushala.p1") },
    { text: t("aboutGaushala.p2") },
    { text: t("aboutGaushala.p3") },
    { h: t("aboutGaushala.visionTitle") },
    { text: t("aboutGaushala.visionP1") },
    { text: t("aboutGaushala.visionP2") },
    { text: t("aboutGaushala.visionP3") },
  ];
  // Figures as previously published on this page.
  const stats = [
    { label: t("aboutGaushala.stat1"), value: "140+" },
    { label: t("aboutGaushala.stat2"), value: "₹65,000+" },
    { label: t("aboutGaushala.stat3"), value: "₹40,000+" },
    { label: t("aboutGaushala.stat4"), value: "₹1,00,000+" },
  ];
  return <SevaAbout blocks={blocks} stats={stats} donate="#gaushala-donation-form" />;
};

export default AboutGaushala;
