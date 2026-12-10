import React from "react";
import { useTranslation } from "react-i18next";
import SevaAbout from "./ui/SevaAbout";

const AboutSchool = () => {
  const { t } = useTranslation();
  const blocks = [
    { text: t("schoolSection.desc") },
    { html: t("aboutSchool.p1") },
    { html: t("aboutSchool.p2") },
    { html: t("aboutSchool.p3") },
    { html: t("aboutSchool.p4") },
  ];
  return <SevaAbout title={t("aboutSchool.title")} blocks={blocks} donate="/schooldonation" />;
};

export default AboutSchool;
