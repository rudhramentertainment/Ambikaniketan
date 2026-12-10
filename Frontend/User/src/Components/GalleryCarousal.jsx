import React from "react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./ui/SectionHeading";
import PhotoSlider from "./ui/PhotoSlider";

// Archive photos (temple construction 1969 onwards) from /public/Old.
const IMAGES = [
  "/Old/1969 Temple Construction 05.jpg",
  "/Old/1969 Temple Construction 09.jpg",
  "/Old/1969 Temple Construction 10.jpg",
  "/Old/1969 Temple Construction 11.jpg",
  "/Old/1969 Temple Construction 12.jpg",
  "/Old/1992 Ambikaniketan Mandir 24th Anniversary11.jpg",
  "/Old/1992 Ambikaniketan Mandir 24th Anniversary13.jpg",
  "/Old/1992 Ambikaniketan Mandir 24th Anniversary15.jpg",
  "/Old/1992 Ambikaniketan Mandir 24th Anniversary16.jpg",
  "/Old/Ranitalav Opening - Diagnostic Hospital04.jpg",
  "/Old/Ranitalav Opening - Diagnostic Hospital05.jpg",
  "/Old/Ranitalav Opening - Diagnostic Hospital06.jpg",
  "/Old/Ranitalav Opening - Diagnostic Hospital09.jpg",
  "/Old/2001 Aarogya Bhavan Opening08.jpg",
  "/Old/2001 Aarogya Bhavan Opening12.jpg",
  "/Old/2001 Aarogya Bhavan Opening14.jpg",
];

const GalleryCarousal = () => {
  const { t } = useTranslation();
  return (
    <section className="section bg-canvas">
      <div className="container-site">
        <SectionHeading eyebrow={t("ui.legacyEyebrow")} title={t("gallery.memoriesTitle")} />
        <PhotoSlider slides={IMAGES} alt={t("gallery.memoriesTitle")} className="mx-auto mt-10 aspect-[4/3] w-full max-w-5xl md:aspect-[16/9]" />
      </div>
    </section>
  );
};

export default GalleryCarousal;
