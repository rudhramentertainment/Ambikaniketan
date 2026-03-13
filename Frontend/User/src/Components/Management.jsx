import React from "react";
import { useTranslation } from "react-i18next";

const Management = () => {
  const { t } = useTranslation();
  return (
    <section
      className="relative py-20 overflow-hidden"
    >
      {/* Top Right Mandala */}
      <img
        src="/decoration 1.png"
        alt="Mandala Decoration"
        className="absolute top-0 right-0 w-40 md:w-60 opacity-80 pointer-events-none select-none"
      />

      {/* Bottom Left Mandala */}
      <img
        src="/decoration 2.png"
        alt="Mandala Decoration"
        className="absolute bottom-0 left-0 w-40 md:w-60 opacity-80 pointer-events-none select-none"
      />

      {/* Main Container */}
      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        {/* Heading */}
        <h2 className="text-2xl md:text-4xl font-bold text-[#8D2032] mb-10">
          {t("management.title")}
        </h2>

        {/* White Box with Proper Image Fit */}
        <div className="bg-white w-full max-w-4xl h-56 md:h-72 mx-auto mb-10 shadow-lg rounded-lg overflow-hidden">
          <img
            src="/trustee1.jpg"
            alt="Management"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Content */}
        <div className="max-w-4xl mx-auto text-left text-[#8D2032] space-y-6 text-base md:text-lg leading-relaxed">
          <p>
            {t("management.p1")}
          </p>
          <p>
            {t("management.p2")}
          </p>
          <p>
            {t("management.p3")}
          </p>
          <p>
            {t("management.p4")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Management;
