import React from "react";
import PhotoSlider from "./PhotoSlider";

const OldAgeSection = () => {
  const slides = [
    "/Vriddhashram/veiddhashram63.jpg",
    "/Vriddhashram/veiddhashram67.jpg",
    "/Vriddhashram/veiddhashram68.jpg",
    "/Vriddhashram/veiddhashram71.jpg",
  ];

  return (
    <PhotoSlider
      className="bg-paper pt-8 md:pt-12 pb-4"
      slides={slides.map((src, i) => ({ src, alt: `Old Age Home Slide ${i + 1}` }))}
    />
  );
};

export default OldAgeSection;
