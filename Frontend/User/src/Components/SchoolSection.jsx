import React from "react";
import { useTranslation } from "react-i18next";
import SevaHero from "./ui/SevaHero";
import { PHOTOS, srcs } from "../config/photos";

const SLIDES = srcs(PHOTOS.school);

const SchoolSection = () => {
  const { t } = useTranslation();
  return <SevaHero title={t("schoolSection.title")} subtitle={t("charitableSection.cards.schoolDesc")} slides={SLIDES} donate="/schooldonation" campaign="school" />;
};

export default SchoolSection;
