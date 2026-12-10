import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const LiveDonation = ({ route = "/gaushaladonation" }) => {
  const { t } = useTranslation();
  return (
    <>
      {/* Floating Live Donate Button with Delayed Pulse */}
      <div className="fixed right-4 bottom-4 z-50">
        <Link
          to={route} // ✅ dynamic route from props
          className="inline-flex items-center justify-center min-h-12 px-5 btn-primary font-bold text-sm text-center leading-tight whitespace-pre-line border border-paper active:translate-y-px"
        >
          {t("liveDonationBtn")}
        </Link>
      </div>
    </>
  );
};

export default LiveDonation;
