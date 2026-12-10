import React from "react";
import { useTranslation } from "react-i18next";
import SevaHero from "./ui/SevaHero";
import { PHOTOS, srcs } from "../config/photos";

const SLIDES = srcs(PHOTOS.nursing);

const NursingSection = () => {
  const { t } = useTranslation();
  return <SevaHero title={t("nursingSection.title")} subtitle={t("sevaCards.nursingDesc")} slides={SLIDES} donate="/nursinghospitaldonation" campaign="nursing" />;
};

export default NursingSection;
