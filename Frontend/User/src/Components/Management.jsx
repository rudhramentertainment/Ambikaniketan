import React from "react";
import { useTranslation } from "react-i18next";

const Management = () => {
  const { t } = useTranslation();
  return (
    <section className="section bg-white">
      <div className="container-site grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <img src="/trustee1.jpg" alt={t("management.title")} loading="lazy" className="aspect-[4/3] w-full rounded-[24px] object-cover lg:sticky lg:top-24" />
        <div>
          <p className="eyebrow mb-3">{t("info.trustTitle")}</p>
          <h2 className="h-section">{t("management.title")}</h2>
          <div className="prose-seva mt-6">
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
