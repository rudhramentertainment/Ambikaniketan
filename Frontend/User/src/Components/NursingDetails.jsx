import React from "react";
import { useTranslation } from "react-i18next";
import SevaNeeds from "./ui/SevaNeeds";
import SevaDonationForm from "./SevaDonationForm";
import { PHOTOS } from "../config/photos";

// Online payment for this seva is not open yet (the old page only toasted "Donation will start soon"),
// so the form runs with `comingSoon`. Drop that prop to switch Razorpay on.
const NursingDetails = () => {
  const { t } = useTranslation();
  const stats = [
    { img: "/Nursing/nursing01.jpg", text: t("nursingStats.stat1") },
    { img: "/Nursing/nursing02.jpg", text: t("nursingStats.stat2") },
    { img: "/Nursing/nursing03.jpg", text: t("nursingStats.stat3") },
  ];
  const expenses = [
    { img: "/Nursing/nursing04.jpg", text: t("nursingStats.exp1") },
    { img: "/Nursing/nursing05.jpg", text: t("nursingStats.exp2") },
    { img: "/Nursing/nursing06.jpg", text: t("nursingStats.exp3") },
    { img: "/Nursing/nursing07.jpg", text: t("nursingStats.exp4") },
  ];
  const requirements = [
    { name: t("nursingStats.req1Name"), amount: t("nursingStats.req1Amt") },
    { name: t("nursingStats.req2Name"), amount: t("nursingStats.req2Amt") },
    { name: t("nursingStats.req3Name"), amount: t("nursingStats.req3Amt") },
    { name: t("nursingStats.req4Name"), amount: t("nursingStats.req4Amt") },
  ];
  // `key` is the purpose string stored by the backend; keep it in English.
  const presets = [
    { key: "Sponsor a Student", amount: 20000, label: t("nursingDonation.purpose1") },
    { key: "Provide Study Material", amount: 5000, label: t("nursingDonation.purpose2") },
    { key: "Support Hostel Facility", amount: 10000, label: t("nursingDonation.purpose3") },
    { key: "Lab Equipment Support", amount: 15000, label: t("nursingDonation.purpose4") },
  ];
  return (
    <>
      <SevaNeeds stats={stats} expTitle={t("nursingStats.expTitle")} expenses={expenses} requirements={requirements} />
      <SevaDonationForm
        id="nursing-donation-form"
        title={t("ui.seva.supportTitle")}
        subtitle={t("ui.seva.supportText")}
        image={PHOTOS.nursing[5].src}
        presets={presets}
        termKey="nursingDonation.term2"
        checkoutName="Nursing College Support"
        comingSoon
      />
    </>
  );
};

export default NursingDetails;
