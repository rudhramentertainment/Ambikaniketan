import React from "react";
import PhotoSlider from "./PhotoSlider";

const EyeHospitalSection = () => {
  const slides = [
    "/Eye/eye hospita83.jpg",
    "/Eye/eye hospita86.jpg",
    "/Eye/eye hospita75.jpg",
    "/Eye/eye hospita63.jpg",
    "/Eye/eye hospita71.jpg",
    "/Eye/eye hospita57.jpg",
    "/Eye/eye hospita74.jpg",
  ];

  return (
    <PhotoSlider
      className="bg-paper pt-8 md:pt-12 pb-4"
      slides={slides.map((src, i) => ({ src, alt: `Eye Hospital Slide ${i + 1}` }))}
    />
  );
};

export default EyeHospitalSection;
