import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { PHOTOS, srcs } from "../config/photos";

const IMAGES = srcs(PHOTOS.mandir).slice(1, 5);

// Temple gallery on Home: a photo mosaic (was a carousel).
const ImageCarousel = () => {
  const { t } = useTranslation();
  return (
    <section className="section bg-canvas" aria-labelledby="temple-gallery-title">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading align="left" eyebrow={t("ui.galleryEyebrow")} title={<span id="temple-gallery-title" className="capitalize">{t("imageCarousel.title").toLowerCase()}</span>} />
          <Link to="/gallery" className="btn btn-outline self-start md:self-auto">
            {t("header.gallery")} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
          {IMAGES.map((src, i) => (
            <figure key={src} className={`overflow-hidden rounded-[20px] bg-line ${i === 0 ? "col-span-2 md:row-span-2" : i === 3 ? "col-span-2" : ""}`}>
              <img src={src} alt={`${t("info.templeTitle")} ${i + 1}`} loading="lazy" className={`h-full w-full object-cover transition-transform duration-700 hover:scale-105 ${i === 0 ? "aspect-[4/3] md:aspect-auto" : "aspect-[4/3]"}`} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageCarousel;
