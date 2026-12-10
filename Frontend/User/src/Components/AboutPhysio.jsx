import React from "react";
import { useTranslation } from "react-i18next";
import SevaAbout from "./ui/SevaAbout";

const AboutPhysio = () => {
  const { t } = useTranslation();
  const blocks = [
    { html: t("aboutPhysio.p1") },
    { html: t("aboutPhysio.p2") },
    { html: t("aboutPhysio.p3") },
    { html: t("aboutPhysio.p4") },
    { h: t("aboutPhysio.futureTitle") },
    { html: t("aboutPhysio.future1") },
    { html: t("aboutPhysio.future2") },
  ];
  // Figures as previously published on this page.
  const stats = [
    { label: t("aboutPhysio.stat1"), value: "1200+" },
    { label: t("aboutPhysio.stat2"), value: "Yes" },
    { label: t("aboutPhysio.stat3"), value: "15+" },
    { label: t("aboutPhysio.stat4"), value: "1,50,000/Month" },
  ];
  return <SevaAbout blocks={blocks} stats={stats} donate="#physio-donation-form" />;
};

export default AboutPhysio;
