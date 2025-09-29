import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const GalleryCarousal = () => {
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
    <section className="relative py-16 overflow-hidden bg-[#E6A318]">
      {/* Background texture */}
      <img
        src="/bg texture.png"
        alt="Texture Background"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
      />

      {/* Title */}
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-8 text-[#8D2032] relative z-10">
        Bharti Maiya Memories
      </h2>

      {/* Carousel */}
      <div className="relative max-w-5xl mx-auto bg-black rounded-lg overflow-hidden">
        {/* Image */}
        <img
          src={images[current]}
          alt={`Bharti Maiya Slide ${current + 1}`}
          className="w-full h-[400px] md:h-[550px] object-cover transition-all duration-500 ease-in-out"
        />

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 -translate-y-1/2 left-3 bg-[#8D2032] text-white p-3 rounded-full hover:bg-[#6a1827] transition"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 -translate-y-1/2 right-3 bg-[#8D2032] text-white p-3 rounded-full hover:bg-[#6a1827] transition"
        >
          <ChevronRight size={28} />
        </button>

        {/* Slide indicator dots */}
        <div className="absolute bottom-4 w-full flex justify-center space-x-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-3 w-3 rounded-full transition ${
                current === idx ? "bg-[#8D2032]" : "bg-white opacity-70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryCarousal;
