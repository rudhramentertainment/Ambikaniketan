import React from "react";
import { useTranslation } from "react-i18next";
import SevaHero from "./ui/SevaHero";
import { PHOTOS, srcs } from "../config/photos";

const SLIDES = srcs(PHOTOS.gaushala);

const GaushalaSection = () => {
  const { t } = useTranslation();
  return <SevaHero title={t("aboutGaushala.title")} subtitle={t("aboutGaushala.subtitle")} slides={SLIDES} donate="#gaushala-donation-form" campaign="gaushala" />;
};

export default GaushalaSection;
