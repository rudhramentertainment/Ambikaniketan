import React from "react";
import { useTranslation } from "react-i18next";

const OurMission = () => {
  const { t } = useTranslation();
  return (
    <section className="band-saffron py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className=" grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7 min-w-0">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-8">
              {t("ourMission.title")}
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-paper/85 max-w-[60ch]">
              <p>{t("ourMission.p1")}</p>
              <p>{t("ourMission.p2")}</p>
              <p>{t("ourMission.p3")}</p>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0 hidden md:flex justify-end">
            <img
              src="/amba mata hands.png"
              alt="Trishul and Hands"
              className="w-full max-w-[420px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
