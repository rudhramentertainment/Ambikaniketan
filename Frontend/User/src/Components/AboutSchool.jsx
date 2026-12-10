import React from "react";
import { useTranslation } from "react-i18next";

const AboutSchool = () => {
  const { t } = useTranslation();
  return (
    <section className="w-full bg-paper-2 py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className=" grid gap-8 lg:gap-16 lg:grid-cols-12">
          <h2 className="lg:col-span-4 text-3xl md:text-4xl font-extrabold text-ink">
            {t("aboutSchool.title")}
          </h2>
          <div className="lg:col-span-8 space-y-5 text-lg text-ink-2 leading-relaxed max-w-[65ch]">
            <p dangerouslySetInnerHTML={{ __html: t("aboutSchool.p1") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutSchool.p2") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutSchool.p3") }} />
            <p dangerouslySetInnerHTML={{ __html: t("aboutSchool.p4") }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSchool;
