import React from "react";
import PhotoSlider from "./PhotoSlider";
import { useTranslation } from "react-i18next";

const SchoolSection = () => {
  const { t } = useTranslation();
  const slides = [
    "/School/school81.jpg",
    "/School/school80.jpg",
    "/School/school98.jpg",
    "/School/school95.jpg",
    "/School/school96.jpg"
  ];
  return (
    <>
    <PhotoSlider
      className="bg-paper pt-10 md:pt-12 pb-12 md:pb-20"
      heading={
        <>
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink leading-[1.02]">
            {t("schoolSection.title")}
          </h1>
          <button type="button" className="mt-8 inline-flex items-center min-h-12 px-7 btn-primary font-bold active:translate-y-px">
            {t("schoolSection.exploreBtn")}
          </button>
        </>
      }
      slides={slides.map((src) => ({ src, alt: "School" }))}
    />

    <section className="w-full bg-paper pb-16 md:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className="border-t border-rule pt-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <p className="lg:col-start-6 lg:col-span-7 text-xl text-ink-2 leading-relaxed max-w-[65ch]">
            {t("schoolSection.desc")}
          </p>
        </div>
      </div>
    </section>
    </>
  );
};

export default SchoolSection;
