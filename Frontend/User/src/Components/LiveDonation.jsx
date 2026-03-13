import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const LiveDonation = ({ route = "/gaushaladonation" }) => {
  const { t } = useTranslation();
  return (
    <>
      {/* Floating Live Donate Button with Delayed Pulse */}
      <div className="fixed right-4 bottom-6 z-50">
        <Link
          to={route} // ✅ dynamic route from props
          className="relative flex items-center justify-center w-16 h-16 rounded-full bg-red-600 text-white shadow-lg"
        >
          {/* Outer Ring with Delay */}
          <span
            className="absolute w-20 h-20 rounded-full bg-red-500 opacity-50 animate-ping"
            style={{ animationDelay: "0.5s" }}
          ></span>

          {/* Inner Circle with Text */}
          <span className="relative z-10 font-bold text-xs text-center leading-tight whitespace-pre-line px-1">
            {t("liveDonationBtn")}
          </span>
        </Link>
      </div>
    </>
  );
};

export default LiveDonation;
