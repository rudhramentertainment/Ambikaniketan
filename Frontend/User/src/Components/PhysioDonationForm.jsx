import React from "react";
import { useTranslation } from "react-i18next";
import SevaDonationForm from "./SevaDonationForm";
import { PHOTOS } from "../config/photos";

// `key` is the purpose string stored by the backend; keep it in English. Also used by the services list on /donation.
export const physioPresets = (t) => [
  { key: "Sponsor 5 Sessions", amount: 2500, label: t("physioDonation.purpose1") },
  { key: "Sponsor 10 Sessions", amount: 5000, label: t("physioDonation.purpose2") },
  { key: "Support Equipment Maintenance", amount: 3000, label: t("physioDonation.purpose3") },
  { key: "General Physiotherapy Support", amount: 1000, label: t("physioDonation.purpose4") },
];

const PhysioDonationForm = () => {
  const { t } = useTranslation();
  const presets = physioPresets(t);
  return (
    <SevaDonationForm
      id="physio-donation-form"
      title={t("physioDonation.title")}
      subtitle={t("physioDonation.subtitle")}
      image={PHOTOS.physio[0].src}
      presets={presets}
      termKey="physioDonation.term2"
    />
  );
};

export default PhysioDonationForm;
