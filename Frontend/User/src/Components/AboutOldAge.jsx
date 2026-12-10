import React from "react";
import { useTranslation } from "react-i18next";
import SevaAbout from "./ui/SevaAbout";

const AboutOldAge = () => {
  const { t } = useTranslation();
  const blocks = [
    { html: t("aboutOldAge.p1") },
    { html: t("aboutOldAge.p2") },
    { html: t("aboutOldAge.p3") },
    { h: t("aboutOldAge.commitTitle") },
    { html: t("aboutOldAge.commit1") },
    { html: t("aboutOldAge.commit2") },
    { html: t("aboutOldAge.commit3") },
    { h: t("aboutOldAge.socialTitle") },
    { html: t("aboutOldAge.social1") },
    { html: t("aboutOldAge.social2") },
  ];
  // Figures as previously published on this page.
  const stats = [
    { label: t("aboutOldAge.stat1"), value: "75+" },
    { label: t("aboutOldAge.stat2"), value: "Yes" },
    { label: t("aboutOldAge.stat3"), value: "2,50,000+/Month" },
  ];
  return <SevaAbout blocks={blocks} stats={stats} donate="#old-age-donation-form" />;
};

export default AboutOldAge;
