import React from "react";
import { useTranslation } from "react-i18next";
import SevaNeeds from "./ui/SevaNeeds";
import SevaDonationForm from "./SevaDonationForm";
import { PHOTOS } from "../config/photos";

// Online payment for this seva is not open yet (the old page only toasted "Donation will start soon"),
// so the form runs with `comingSoon`. Drop that prop to switch Razorpay on.
const SchoolDetails = () => {
  const { t } = useTranslation();
  const stats = [
    { img: "/School/students.png", text: t("schoolStats.stat1") },
    { img: "/School/school95.jpg", text: t("schoolStats.stat2") },
    { img: "/School/school90.jpg", text: t("schoolStats.stat3") },
  ];
  const expenses = [
    { img: "/School/building-maintenance.png", text: t("schoolStats.exp1") },
    { img: "/School/lab-equipments.png", text: t("schoolStats.exp2") },
    { img: "/School/hostel.png", text: t("schoolStats.exp3") },
    { img: "/School/medical-camp.png", text: t("schoolStats.exp4") },
  ];
  const requirements = [
    { name: t("schoolStats.req1Name"), amount: t("schoolStats.req1Amt") },
    { name: t("schoolStats.req2Name"), amount: t("schoolStats.req2Amt") },
    { name: t("schoolStats.req3Name"), amount: t("schoolStats.req3Amt") },
    { name: t("schoolStats.req4Name"), amount: t("schoolStats.req4Amt") },
  ];
  // `key` is the purpose string stored by the backend; keep it in English.
  const presets = [
    { key: "Sponsor a child", amount: 5000, label: t("schoolDonation.purpose1") },
    { key: "Books Donation", amount: 1500, label: t("schoolDonation.purpose2") },
    { key: "Hostel Support", amount: 10000, label: t("schoolDonation.purpose3") },
  ];
  return (
    <>
      <SevaNeeds stats={stats} expTitle={t("eyeStats.otherExpensesTitle")} expenses={expenses} requirements={requirements} />
      <SevaDonationForm
        id="school-donation-form"
        title={t("ui.seva.supportTitle")}
        subtitle={t("ui.seva.supportText")}
        image={PHOTOS.school[5].src}
        presets={presets}
        termKey="schoolDonation.term2"
        checkoutName="School Support"
        comingSoon
      />
    </>
  );
};

export default SchoolDetails;
