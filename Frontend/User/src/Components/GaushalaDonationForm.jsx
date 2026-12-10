import React from "react";
import { useTranslation } from "react-i18next";
import SevaDonationForm from "./SevaDonationForm";
import { PHOTOS } from "../config/photos";

// `key` is the purpose string stored by the backend; keep it in English.
const GaushalaDonationForm = () => {
  const { t } = useTranslation();
  const presets = [
    { key: "Feed a cow for a week", amount: 2000, label: t("gaushalaDonation.purpose1") },
    { key: "Feed a cow for a month", amount: 8000, label: t("gaushalaDonation.purpose2") },
    { key: "Feed all cows for one day", amount: 35000, label: t("gaushalaDonation.purpose3") },
    { key: "Support medical expenses", amount: 5000, label: t("gaushalaDonation.purpose4") },
    { key: "General Gaushala Support", amount: 1000, label: t("gaushalaDonation.purpose5") },
  ];
  return (
    <SevaDonationForm
      id="gaushala-donation-form"
      title={t("gaushalaDonation.title")}
      subtitle={t("gaushalaDonation.subtitle")}
      image={PHOTOS.gaushala[0].src}
      presets={presets}
      termKey="donationForm.term2"
    />
  );
};

export default GaushalaDonationForm;
