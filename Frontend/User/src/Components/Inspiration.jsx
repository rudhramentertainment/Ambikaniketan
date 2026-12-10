import React from "react";
import { useTranslation } from "react-i18next";
import PhotoSlider from "./PhotoSlider";

const Inspiration = () => {
  const { t } = useTranslation();
  const images = [
    "/Baa/baa08.jpg",
    "/Baa/baa09.jpg",
    "/Baa/baa10.jpg",
    "/Baa/baa08.jpg",
    "/Baa/baa09.jpg",
    "/Baa/baa10.jpg",
  ];

  return (
    <PhotoSlider
      heading={<h2 className="text-3xl md:text-4xl font-extrabold text-ink"><span className="inline-block lowercase first-letter:uppercase">{t("inspiration.heading")}</span></h2>}
      slides={images.map((src, idx) => ({ src, alt: `Inspiration ${idx + 1}` }))}
    />
  );
};

export default Inspiration;
