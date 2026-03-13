import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import React from "react";
import { useTranslation } from "react-i18next";

const Inspiration = () => {
  const { t } = useTranslation();
  const images = [
    "/Baa/baa08.jpg",
    "/Baa/baa09.jpg",
    "/Baa/baa10.jpg",
    "/Baa/baa08.jpg",
    "/Baa/baa09.jpg",
    "/Baa/baa10.jpg",
  ];

  return (
    <section className="bg-[#f8f1e3] py-12 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Heading */}
        <h2 className="text-xl md:text-2xl font-bold text-center mb-10 text-[#8D2032] uppercase tracking-wider">
          {t("inspiration.heading")}
        </h2>

        {/* Swiper Carousel */}
        <div className="relative">
          <Swiper
            modules={[Pagination]}
            pagination={{
              clickable: true,
              el: ".inspiration-pagination",
            }}
            loop={true}
            centeredSlides={true}
            spaceBetween={20}
            slidesPerView={1.2}
            breakpoints={{
              640: { slidesPerView: 1.8 },
              1024: { slidesPerView: 2.5 },
              1280: { slidesPerView: 3 },
            }}
            className="inspiration-swiper"
          >
            {images.map((src, idx) => (
              <SwiperSlide key={idx}>
                <div className="w-full h-[180px] sm:h-[260px] md:h-[320px] lg:h-[380px] overflow-hidden rounded-[20px] shadow-lg transition-transform duration-500">
                  <img
                    src={src}
                    alt={`Inspiration ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Dots below carousel */}
          <div className="inspiration-pagination mt-8 flex justify-center gap-3"></div>
        </div>
      </div>

      {/* ✅ Custom CSS for side-image opacity and dots */}
      <style>{`
        .inspiration-swiper .swiper-slide {
          opacity: 0.4;
          transition: opacity 0.5s ease;
        }

        .inspiration-swiper .swiper-slide-active {
          opacity: 1;
        }

        .inspiration-pagination .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: #C4C4C4;
          opacity: 1;
          margin: 0 !important;
          transition: all 0.3s ease;
        }

        .inspiration-pagination .swiper-pagination-bullet-active {
          background: #8D2032;
          transform: scale(1.2);
        }
      `}</style>
    </section>
  );
};

export default Inspiration;
