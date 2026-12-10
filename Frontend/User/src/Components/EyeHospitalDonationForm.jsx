import React from "react";
import { useTranslation } from "react-i18next";
import SevaDonationForm from "./SevaDonationForm";
import { PHOTOS } from "../config/photos";

// `key` is the purpose string stored by the backend; keep it in English.
const EyeHospitalDonationForm = () => {
  const { t } = useTranslation();
  const presets = [
    { key: "Sponsor a treatment", amount: 5000, label: t("eyeDonation.purpose1") },
    { key: "Eye Checkup", amount: 500, label: t("eyeDonation.purpose2") },
    { key: "Free Medicine Support", amount: 1000, label: t("eyeDonation.purpose3") },
    { key: "Sponsor a Surgery", amount: 25000, label: t("eyeDonation.purpose4") },
  ];
  return (
    <SevaDonationForm
      id="eyehospital-donation-form"
      title={t("aboutEyeHospital.title")}
      subtitle={t("eyeDonation.subtitle")}
      image={PHOTOS.eye[2].src}
      presets={presets}
      termKey="eyeDonation.term2"
    />
  );
};

export default EyeHospitalDonationForm;
