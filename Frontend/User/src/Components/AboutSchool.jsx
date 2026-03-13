import React from "react";
import { useTranslation } from "react-i18next";

const AboutSchool = () => {
  const { t } = useTranslation();
  return (
    <section
      className="relative w-full  text-[#8D2032] px-4 sm:px-8 md:px-16 py-12 md:py-20"
      style={{
        backgroundImage: "url('/donationtexture.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "contain",
      }}
    >
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 "></div>

      <div className="relative max-w-5xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6">
          {t("aboutSchool.title")}
        </h2>

        <p
          className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mb-4"
          dangerouslySetInnerHTML={{ __html: t("aboutSchool.p1") }}
        />

        <p
          className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mb-4"
          dangerouslySetInnerHTML={{ __html: t("aboutSchool.p2") }}
        />

        <p
          className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mb-4"
          dangerouslySetInnerHTML={{ __html: t("aboutSchool.p3") }}
        />

        <p
          className="text-sm sm:text-base md:text-lg leading-relaxed text-justify"
          dangerouslySetInnerHTML={{ __html: t("aboutSchool.p4") }}
        />
      </div>
    </section>
  );
};

export default AboutSchool;
