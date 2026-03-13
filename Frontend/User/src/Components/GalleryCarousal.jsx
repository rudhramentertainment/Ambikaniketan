import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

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

  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative py-16 overflow-hidden bg-white">
      {/* Title */}
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-12 text-[#8D2032] relative z-10 uppercase tracking-tight">
        {t("gallery.memoriesTitle")}
      </h2>

      {/* Carousel Container - 80% Width */}
      <div className="relative w-[95%] md:w-[80%] mx-auto bg-black rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
        {/* Image */}
        <img
          src={images[current]}
          alt={`Bharti Maiya Slide ${current + 1}`}
          className="w-full h-[350px] sm:h-[500px] md:h-[650px] object-cover transition-all duration-500 ease-in-out"
        />

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 -translate-y-1/2 left-4 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm transition-all"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 -translate-y-1/2 right-4 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm transition-all"
        >
          <ChevronRight size={28} />
        </button>

        {/* Slide indicator dots */}
        <div className="absolute bottom-6 w-full flex justify-center space-x-3">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${current === idx ? "bg-white w-6" : "bg-white/50"
                }`}
            />
          ))}
        </div>
      </div>
    </section>

  );
};

export default GalleryCarousal;
