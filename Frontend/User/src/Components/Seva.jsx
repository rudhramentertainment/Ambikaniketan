import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Seva = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const isGalleryPage = location.pathname === "/gallery";

  const getTitle = () => {
    if (location.pathname === "/") return "Seva";
    if (location.pathname === "/gallery") return "Gallery";
    return "Page";
  };

  // ✅ Static images array (for gallery page)
  const images = [
    "/Gallery/1992 Ambikaniketan Mandir 24th Anniversary10.jpg",
    "/Gallery/1992 Ambikaniketan Mandir 24th Anniversary15.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening07.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening10.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening11.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening12.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening14.jpg",
    "/Gallery/Ranitalav Opening - Diagnostic Hospital05.jpg",
    "/Gallery/Ranitalav Opening - Diagnostic Hospital07.jpg",
    "/Gallery/Ranitalav Opening - Diagnostic Hospital08.jpg",
  ];

  // ✅ Seva items (Carousel data)
  const sevaItems = [
    {
      title: t("sevaCards.gaushala"),
      image: "/Gaushala/Gaushala new43.jpg",
      description: t("sevaCards.gaushalaDesc"),
      link: "/gaushala",
    },
    {
      title: t("sevaCards.oldAgeHome"),
      image: "/Vriddhashram/veiddhashram70.jpg",
      description: t("sevaCards.oldAgeDesc"),
      link: "/oldagehome",
    },
    {
      title: t("sevaCards.school"),
      image: "/School/school00.jpg",
      description: t("sevaCards.schoolDesc"),
      link: "/school",
    },
    {
      title: t("sevaCards.eyeHospital"),
      image: "/Eye/eye hospita89.jpg",
      description: t("sevaCards.eyeDesc"),
      link: "/eyehospital",
    },
    {
      title: t("sevaCards.physiotherapy"),
      image: "/Physio/physiotherapy46.jpg",
      description: t("sevaCards.physioDesc"),
      link: "/physiotherapy",
    },
    {
      title: t("sevaCards.nursing"),
      image: "/Nursing/nursing08.jpg",
      description: t("sevaCards.nursingDesc"),
      link: "/nursinghospital",
    },
  ];

  // ✅ Carousel state
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? sevaItems.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === sevaItems.length - 1 ? 0 : prev + 1));
  };

  const activeItem = sevaItems[currentIndex];

  return (
    <section
      className="relative py-12"
      style={{
        backgroundImage: `url('/seva-bg.png')`,
        backgroundRepeat: "repeat",
        backgroundSize: "contain",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-6xl">
        {/* ✅ Title */}
        {/* <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 underline underline-offset-4 text-[#8D2032]">
          {getTitle()}
        </h2> */}

        {isGalleryPage ? (
          // ✅ Gallery Grid
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((src, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition transform hover:scale-[1.02] bg-white"
              >
                <img
                  src={src}
                  alt={`Gallery ${idx + 1}`}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          // ✅ Seva Carousel
          <div className="relative w-full max-w-[95%] md:max-w-[70%] mx-auto">
            {/* ✅ CARD CONTAINER */}
            <div
              className="
                relative w-full
                bg-white rounded-3xl shadow-xl overflow-hidden
                border border-gray-100
              "
            >
              {/* Image */}
              <div className="w-full h-[220px] sm:h-[320px] md:h-[450px] overflow-hidden">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 md:p-10 text-center">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#8D2032] uppercase tracking-wide">
                  {activeItem.title}
                </h3>

                <p className="text-sm sm:text-base md:text-lg text-gray-600 mt-3 leading-relaxed max-w-2xl mx-auto">
                  {activeItem.description}
                </p>

                <Link
                  to={activeItem.link}
                  className="inline-block mt-6 px-6 py-2.5 bg-[#8D2032] text-white rounded-full text-sm font-semibold hover:bg-[#a32b3d] transition-colors shadow-md uppercase tracking-wider"
                >
                  {t("sevaCards.readMore")}
                </Link>
              </div>

              {/* ✅ LEFT ARROW (Inside Section) */}
              <button
                onClick={prevSlide}
                className="
                  absolute left-2 sm:left-4
                  top-1/2 -translate-y-1/2
                  z-20
                  w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14
                  flex items-center justify-center
                  bg-black/20 backdrop-blur-md
                  text-white
                  rounded-full
                  hover:bg-[#8D2032]
                  hover:scale-110
                  transition-all duration-300
                  group
                "
                aria-label="Previous"
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              {/* ✅ RIGHT ARROW (Inside Section) */}
              <button
                onClick={nextSlide}
                className="
                  absolute right-2 sm:right-4
                  top-1/2 -translate-y-1/2
                  z-20
                  w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14
                  flex items-center justify-center
                  bg-black/20 backdrop-blur-md
                  text-white
                  rounded-full
                  hover:bg-[#8D2032]
                  hover:scale-110
                  transition-all duration-300
                  group
                "
                aria-label="Next"
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* ✅ Carousel Pagination Dots */}
            <div className="flex justify-center mt-6 space-x-2">
              {sevaItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${currentIndex === idx
                    ? "bg-[#8D2032] w-6"
                    : "bg-[#8D2032]/30 w-2 hover:bg-[#8D2032]/50"
                    }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Seva;
