import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const GaushalaSection = () => {
  const slides = [
    "/Gaushala/Gaushala new45.jpg",
    "/Gaushala/Gaushala new46.jpg",
    "/Gaushala/Gaushala new55.jpg",
    "/Gaushala/Gaushala new42.jpg",
    "/Gaushala/Gaushala new54.jpg",
    "/Gaushala/Gaushala new48.jpg"
  ];

  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="w-full bg-white">
      {/* Full-width Carousel Image */}
      <div className="relative w-full overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="w-full flex-shrink-0">
              <img
                src={slide}
                alt={`Gaushala Slide ${index + 1}`}
                className="w-full h-[300px] sm:h-[450px] md:h-[600px] lg:h-[750px] object-cover"
              />
            </div>
          ))}
        </div>

        {/* Navigation Arrows (Optional, but good for UX) */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Dots Indicator - Below the image */}
      <div className="flex justify-center items-center gap-2 py-6">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`transition-all duration-300 rounded-full ${current === index ? "w-4 h-4 bg-[#8D2032]" : "w-3 h-3 bg-[#D9D9D9]"
              }`}
          />
        ))}
      </div>
    </section>
  );
};

export default GaushalaSection;

