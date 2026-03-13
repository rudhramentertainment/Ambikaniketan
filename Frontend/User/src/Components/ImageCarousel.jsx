import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const ImageCarousel = () => {
  const { t } = useTranslation();
  const images = [
    "/Mandir/mandir26.jpg",
    "/Mandir/mandir18.jpg",
    "/Mandir/mandir30.jpg",
    "/Mandir/mandir20.jpg",
  ];

  return (
    <section className="bg-[#ffffff] py-10 sm:py-12 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* ✅ Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#8D2032] text-center mb-10">
          {t("imageCarousel.title")}
        </h2>

        {/* ✅ Main Wrapper: Flex on desktop, Block on mobile */}
        <div className="relative mx-auto w-full max-w-[1200px] sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-6">

          {/* ✅ LEFT ARROW */}
          <button
            className="
              swiper-button-prev-custom
              flex items-center justify-center
              w-10 h-10 sm:w-14 sm:h-14
              rounded-full
              bg-white
              border-2 border-[#8D2032]
              shadow-lg
              text-[#8D2032]
              hover:bg-[#8D2032]
              hover:text-white
              hover:scale-110
              transition-all duration-300
              select-none
              cursor-pointer
              
              /* Mobile: Absolute positioning */
              absolute left-2 top-1/2 -translate-y-1/2 z-20
              
              /* Desktop: Static in flex flow */
              sm:static sm:translate-y-0
            "
            aria-label="Previous slide"
          >
            <svg
              className="w-6 h-6 sm:w-8 sm:h-8"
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

          {/* ✅ Swiper Container */}
          <div className="w-full max-w-[800px] relative mx-auto">
            <Swiper
              modules={[Pagination, Navigation]}
              slidesPerView={1}
              loop={true}
              navigation={{
                prevEl: ".swiper-button-prev-custom",
                nextEl: ".swiper-button-next-custom",
              }}
              pagination={{
                clickable: true,
                el: ".custom-swiper-pagination",
              }}
              className="rounded-2xl"
            >
              {images.map((src, idx) => (
                <SwiperSlide key={idx}>
                  <div className="w-full overflow-hidden rounded-2xl shadow-lg bg-white">
                    <div className="w-full h-[220px] sm:h-[320px] md:h-[420px] overflow-hidden">
                      <img
                        src={src}
                        alt={`Temple Gallery ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {/* ✅ Dots (Positioned below the swiper inside this container) */}
            <div className="custom-swiper-pagination mt-6 flex justify-center"></div>
          </div>

          {/* ✅ RIGHT ARROW */}
          <button
            className="
              swiper-button-next-custom
              flex items-center justify-center
              w-10 h-10 sm:w-14 sm:h-14
              rounded-full
              bg-white
              border-2 border-[#8D2032]
              shadow-lg
              text-[#8D2032]
              hover:bg-[#8D2032]
              hover:text-white
              hover:scale-110
              transition-all duration-300
              select-none
              cursor-pointer

              /* Mobile: Absolute positioning */
              absolute right-2 top-1/2 -translate-y-1/2 z-20
              
              /* Desktop: Static in flex flow */
              sm:static sm:translate-y-0
            "
            aria-label="Next slide"
          >
            <svg
              className="w-6 h-6 sm:w-8 sm:h-8"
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
      </div>

      {/* ✅ Dot style */}
      <style>{`
        .custom-swiper-pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
        }

        .custom-swiper-pagination .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          border-radius: 9999px;
          background: #E0C9CB; /* Light brown for inactive */
          opacity: 1;
          margin: 0 !important;
          transition: background 0.3s ease;
        }

        .custom-swiper-pagination .swiper-pagination-bullet-active {
          background: #8D2032; /* Dark/Active brown */
          width: 12px;
          height: 12px;
        }
      `}</style>
    </section>
  );
};

export default ImageCarousel;
