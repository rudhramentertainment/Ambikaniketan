import React from "react";
import { useTranslation } from "react-i18next";
import SevaHero from "./ui/SevaHero";
import { PHOTOS, srcs } from "../config/photos";

const SLIDES = srcs(PHOTOS.physio);

const PhysioSection = () => {
  const { t } = useTranslation();
  return <SevaHero title={t("aboutPhysio.title")} subtitle={t("aboutPhysio.subtitle")} slides={SLIDES} donate="#physio-donation-form" campaign="physiotherapy" />;
};

export default PhysioSection;
