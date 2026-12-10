import React from "react";
import { useTranslation } from "react-i18next";
import SevaHero from "./ui/SevaHero";
import { PHOTOS, srcs } from "../config/photos";

const SLIDES = srcs(PHOTOS.oldage);

const OldAgeSection = () => {
  const { t } = useTranslation();
  return <SevaHero title={t("aboutOldAge.title")} subtitle={t("aboutOldAge.subtitle")} slides={SLIDES} donate="#old-age-donation-form" campaign="oldAgeHome" />;
};

export default OldAgeSection;
