import React from "react";
import { useTranslation } from "react-i18next";

const OurPhilosophy = () => {
  const { t } = useTranslation();
  return (
    <section className="bg-paper-2 text-ink py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className=" grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 min-w-0 flex lg:justify-start">
            <img
              src="/amba mata face.png"
              alt="Face Illustration"
              className="w-40 md:w-56 object-contain"
            />
          </div>

          <div className="lg:col-span-8 min-w-0">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-8">
              {t("ourVision.title")}
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-ink-2 max-w-[65ch]">
              <p>{t("ourVision.p1")}</p>
              <p>{t("ourVision.p2")}</p>
              <p>{t("ourVision.p3")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPhilosophy;
