import React from "react";
import { useTranslation } from "react-i18next";
import PhotoSlider from "./PhotoSlider";

const GalleryCarousal = () => {
  const { t } = useTranslation();
  // ✅ List of images from /public/Old (must match filenames)
  const images = [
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

  return (
    <PhotoSlider
      className="bg-paper py-16 md:py-24"
      heading={<h2 className="text-3xl md:text-4xl font-extrabold text-ink">{t("gallery.memoriesTitle")}</h2>}
      slides={images.map((src, idx) => ({ src, alt: `Bharti Maiya Slide ${idx + 1}` }))}
    />
  );
};

export default GalleryCarousal;
