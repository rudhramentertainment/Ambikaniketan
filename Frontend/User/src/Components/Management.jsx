import React from "react";
import { useTranslation } from "react-i18next";

const Management = () => {
  const { t } = useTranslation();
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <h2 className=" mb-10 text-3xl md:text-4xl font-extrabold text-ink">
          {t("management.title")}
        </h2>

        <div className="w-full aspect-[16/9] md:aspect-[21/9] mb-10 overflow-hidden rounded-2xl bg-paper-3">
          <img
            src="/trustee1.jpg"
            alt="Management"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-start-5 lg:col-span-8 min-w-0 text-ink-2 space-y-5 text-lg leading-relaxed max-w-[65ch]">
            <p>{t("management.p1")}</p>
            <p>{t("management.p2")}</p>
            <p>{t("management.p3")}</p>
            <p>{t("management.p4")}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Management;
