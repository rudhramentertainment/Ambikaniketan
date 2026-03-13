import React from "react";
import { useTranslation } from "react-i18next";

const MissionPhilosophy = () => {
  const { t } = useTranslation();
  return (
    <section
      className="relative text-[#8D2032] py-16"
      style={{
        // backgroundColor: "#8D2032",
        // backgroundImage: "url('/mission and philosophy bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Container */}
      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-10">
          {t("missionPhilosophy.heading")}
        </h2>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side (Text + Decorations) */}
          <div className="space-y-3.5">
            <center><img
              src="/decoration.png"
              alt="Decoration Top"
              className=""
            /></center>
            <div className="flex justify-center md:justify-start">

            </div>

            <h3 className="font-semibold text-lg">{t("missionPhilosophy.subtitle")}</h3>
            <p className="text-sm md:text-base leading-relaxed">
              {t("missionPhilosophy.text1")}
            </p>
            <p className="text-sm md:text-base leading-relaxed">
              {t("missionPhilosophy.text2")}
            </p>
            <p className="text-sm md::text-base leading-relaxed">
              {t("missionPhilosophy.text3")}
            </p>

            <div className="flex justify-center md:justify-start">

            </div>
            <center> <img
              src="/decoration2.png"
              alt="Decoration Bottom"
              className=""
            /></center>
          </div>

          {/* Right Side (Image Box in Middle) */}
          <div className="flex justify-center md:justify-end items-center">
            <div className="bg-white w-full md:w-[400px] h-[280px] shadow-lg rounded-md overflow-hidden">
              <img
                src="/Baa/1995 Bhartimaiya Murti Pranpratishtha76.jpg"
                alt="Pujya Bharti Maiya"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionPhilosophy;
