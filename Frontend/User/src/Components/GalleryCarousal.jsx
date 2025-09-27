import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; // arrow icons

const GalleryCarousal = () => {
    const images = [
    "/bghome.png",
    "/bgheader.png",
    "/bghome.png",
    "/bghome.png",
  ];

    const [current, setCurrent] = useState(0);
     const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };
 
  return (
    <section
      className="relative py-16 overflow-hidden"
      style={{ backgroundColor: "#E6A318" }}
    >
      {/* Background texture */}
      <img
        src="/bg texture.png"
        alt="Texture Background"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
      />

      {/* Title */}
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-8 text-[#8D2032] relative z-10">
        Bharti Maiya
      </h2>

      {/* White Carousel Box */}
      <div className="relative max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        {/* Image */}
        <img
          src={images[current]}
          alt="Bharti Maiya Slide"
          className="w-full h-64 md:h-96 object-contain"
        />

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 -translate-y-1/2 left-3 bg-[#8D2032] text-white p-2 rounded-full hover:bg-[#6a1827] transition"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 -translate-y-1/2 right-3 bg-[#8D2032] text-white p-2 rounded-full hover:bg-[#6a1827] transition"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  )
}

export default GalleryCarousal