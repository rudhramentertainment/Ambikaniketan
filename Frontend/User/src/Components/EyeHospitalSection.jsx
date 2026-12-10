import React from "react";
import { useTranslation } from "react-i18next";
import SevaHero from "./ui/SevaHero";
import { PHOTOS, srcs } from "../config/photos";

const SLIDES = srcs(PHOTOS.eye);

const EyeHospitalSection = () => {
  const { t } = useTranslation();
  return <SevaHero title={t("aboutEyeHospital.title")} subtitle={t("aboutEyeHospital.subtitle")} slides={SLIDES} donate="#eyehospital-donation-form" campaign="eyeHospital" />;
};

export default EyeHospitalSection;
