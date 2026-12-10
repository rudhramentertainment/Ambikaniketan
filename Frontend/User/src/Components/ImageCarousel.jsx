import React from "react";
import { useTranslation } from "react-i18next";
import PhotoSlider from "./PhotoSlider";

const ImageCarousel = () => {
  const { t } = useTranslation();
  const images = [
    "/Mandir/mandir26.jpg",
    "/Mandir/mandir18.jpg",
    "/Mandir/mandir30.jpg",
    "/Mandir/mandir20.jpg",
  ];

  return (
    <PhotoSlider
      className="bg-paper-2 py-20 md:py-28"
      heading={
        <h2 className="text-3xl md:text-4xl font-extrabold text-ink">
          <span className="inline-block lowercase first-letter:uppercase">{t("imageCarousel.title")}</span>
        </h2>
      }
      slides={images.map((src, idx) => ({ src, alt: `Temple Gallery ${idx + 1}` }))}
    />
  );
};

export default ImageCarousel;
