import React from "react";
import { useTranslation } from "react-i18next";
import SevaDonationForm from "./SevaDonationForm";
import { PHOTOS } from "../config/photos";

// `key` is the purpose string stored by the backend; keep it in English. Also used by the services list on /donation.
export const oldAgePresets = (t) => [
  { key: "Food Donation", amount: 1500, label: t("oldAgeDonation.purpose1") },
  { key: "Medical Support", amount: 5000, label: t("oldAgeDonation.purpose2") },
  { key: "Building Maintenance", amount: 10000, label: t("oldAgeDonation.purpose3") },
  { key: "Entertainment Support", amount: 2000, label: t("oldAgeDonation.purpose4") },
  { key: "Transportation Support", amount: 3000, label: t("oldAgeDonation.purpose5") },
  { key: "General Welfare", amount: 1000, label: t("oldAgeDonation.purpose6") },
];

const OldAgeDonationForm = () => {
  const { t } = useTranslation();
  const presets = oldAgePresets(t);
  return (
    <SevaDonationForm
      id="old-age-donation-form"
      title={t("aboutOldAge.title")}
      subtitle={t("oldAgeDonation.subtitle")}
      image={PHOTOS.oldage[1].src}
      presets={presets}
      termKey="oldAgeDonation.term2" withSevaDate
    />
  );
};

export default OldAgeDonationForm;
