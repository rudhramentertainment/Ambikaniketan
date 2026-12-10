import React from "react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./ui/SectionHeading";

const IMAGES = ["/Baa/baa08.jpg", "/Baa/baa09.jpg", "/Baa/baa10.jpg"];

const Inspiration = () => {
  const { t } = useTranslation();
  return (
    <section className="section bg-canvas">
      <div className="container-site">
        <SectionHeading eyebrow={t("aboutPage.pujyaTitle")} title={<span className="capitalize">{t("inspiration.heading").toLowerCase()}</span>} />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {IMAGES.map((src, i) => (
            <figure key={src} className="overflow-hidden rounded-[20px] bg-line">
              <img src={src} alt={`${t("aboutPage.pujyaTitle")} ${i + 1}`} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Inspiration;
