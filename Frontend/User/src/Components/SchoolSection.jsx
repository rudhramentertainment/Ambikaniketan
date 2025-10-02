import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SchoolSection = () => {
  const slides = [
    "/School/school81.jpg",
    "/School/school80.jpg",
    "/School/school98.jpg",
    "/School/school95.jpg",
    "/School/school96.jpg"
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
      className="relative w-full min-h-screen flex items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage: "url('/School/school02.jpg')",
        backgroundSize: "cover", // ✅ Full coverage without cutting major parts
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* 🔥 Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70"></div>

      <div className="relative container mx-auto px-6 md:px-12 z-10 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Content */}
        <div className="max-w-lg text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            School
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-6 opacity-90">

            Pujya Ma always believed that for the true development of society, it is essential to nurture both religion and culture while seeking the blessings of Goddess Saraswati, the goddess of knowledge. With this vision, she laid the foundation of a school dedicated to providing education to underprivileged children. The institution is not just a school but a temple of learning, where every child is given an equal opportunity to grow and excel. It has been developed as a modern school, equipped with all the necessary facilities, so that children from needy backgrounds can receive the same standard of education that large and reputed schools provide. Along with academics, the school also focuses on discipline, values, and overall personality development. Through this initiative, Pujya Ma fulfilled her belief that Vidyadaan is the greatest donation. We invite you to join hands in this noble service of spreading knowledge and empowering the future.

          </p>
          <button className="bg-[#5A2D34] hover:bg-[#421f25] transition px-6 py-3 rounded-lg text-white font-semibold shadow-lg">
            Explore Now
          </button>
        </div>

        {/* Right Carousel - Transparent Background */}
        <div className="relative w-full md:w-1/2 max-w-lg rounded-2xl overflow-hidden shadow-lg">
          <img
            src={slides[current]}
            alt="School"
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

export default SchoolSection;
