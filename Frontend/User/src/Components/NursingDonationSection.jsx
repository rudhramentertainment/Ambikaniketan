import React from "react";
import { useTranslation } from "react-i18next";
import PageHero from "./ui/PageHero";
import { PHOTOS } from "../config/photos";

const NursingDonationSection = () => {
  const { t } = useTranslation();
  return (
    <PageHero
      image={PHOTOS.nursing[0].src}
      eyebrow={t("ui.donateEyebrow")}
      title={t("nursingSection.title")}
      subtitle={t("charitableSection.cards.nursingDesc")}
      crumbs={[{ label: t("header.seva"), to: "/nursinghospital" }]}
    />
  );
};

export default NursingDonationSection;
