import React from "react";
import { useTranslation } from "react-i18next";
import PageHero from "./ui/PageHero";
import { PHOTOS } from "../config/photos";

const SchoolDonationSection = () => {
  const { t } = useTranslation();
  return (
    <PageHero
      image={PHOTOS.school[0].src}
      eyebrow={t("ui.donateEyebrow")}
      title={t("schoolSection.title")}
      subtitle={t("charitableSection.cards.schoolDesc")}
      crumbs={[{ label: t("header.seva"), to: "/school" }]}
    />
  );
};

export default SchoolDonationSection;
