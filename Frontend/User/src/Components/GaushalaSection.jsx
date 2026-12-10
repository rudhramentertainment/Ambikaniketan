import React from "react";
import PhotoSlider from "./PhotoSlider";

const GaushalaSection = () => {
  const slides = [
    "/Gaushala/Gaushala new45.jpg",
    "/Gaushala/Gaushala new46.jpg",
    "/Gaushala/Gaushala new55.jpg",
    "/Gaushala/Gaushala new42.jpg",
    "/Gaushala/Gaushala new54.jpg",
    "/Gaushala/Gaushala new48.jpg"
  ];

  return (
    <PhotoSlider
      className="bg-paper pt-8 md:pt-12 pb-4"
      slides={slides.map((src, i) => ({ src, alt: `Gaushala Slide ${i + 1}` }))}
    />
  );
};

export default GaushalaSection;
