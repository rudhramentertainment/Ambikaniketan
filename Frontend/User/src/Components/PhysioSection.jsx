import React from "react";
import PhotoSlider from "./PhotoSlider";

const PhysioSection = () => {
  const slides = [
    "/Physio/physiotherapy46.jpg",
    "/Physio/physiotherapy70.jpg",
    "/Physio/physiotherapy56.jpg",
    "/Physio/physiotherapy60.jpg",
    "/Physio/physiotherapy65.jpg",
    "/Physio/physiotherapy76.jpg",
  ];

  return (
    <PhotoSlider
      className="bg-paper pt-8 md:pt-12 pb-4"
      slides={slides.map((src, i) => ({ src, alt: `Physiotherapy Slide ${i + 1}` }))}
    />
  );
};

export default PhysioSection;
