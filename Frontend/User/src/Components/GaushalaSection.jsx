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
    <section
      className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage: "url('/Gaushala/Gaushala new56.jpg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* 🔥 Dark Overlay for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70"></div>

      <div className="relative container mx-auto px-6 md:px-12 z-10 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Content */}
        <div className="max-w-lg text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            Gaushala
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-6 opacity-90">
            In India, the cow has always been revered as a symbol of purity, nurturing, and selfless giving. To honor this sacred bond and recognize its vital role in human life, the late Pujya Bharatimayya established a cow shelter under the Shri Ambika Niketan Trust. What began humbly with just two cows has now flourished into a shelter of over 160 healthy and well-cared-for cows. Here, love and devotion meet responsibility, ensuring that every cow receives proper food, shelter, and medical care. Through this seva, the Trust continues to uphold India’s timeless tradition of gau seva with compassion and dignity.
          </p>
          <button className="bg-[#5A2D34] hover:bg-[#421f25] transition px-6 py-3 rounded-lg text-white font-semibold shadow-lg">
            Explore Now
          </button>
        </div>

        {/* Right Carousel - Transparent Background */}
        <div className="relative w-full md:w-1/2 max-w-lg rounded-2xl overflow-hidden shadow-lg">
          <img
            src={slides[current]}
            alt="Cow"
            className="w-full h-72 md:h-96 object-cover rounded-2xl"
          />

          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 -translate-y-1/2 left-3 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full shadow-md"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute top-1/2 -translate-y-1/2 right-3 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full shadow-md"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
            {slides.map((_, index) => (
              <span
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full cursor-pointer transition-all ${current === index ? "bg-white" : "bg-gray-500/70"
                  }`}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GaushalaSection;
