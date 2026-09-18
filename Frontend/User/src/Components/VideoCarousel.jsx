import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Info, Heart, Calendar, Map } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import tributeImg from "../assets/image.png";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const VideoCarousel = ({ scrollToEvents, scrollToVisitorsGuide }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const heroImages = [
    "/ambemaa.jpg",
    "/droneshotbg.jpg",
    "/Mandir/mandir20.jpg",
  ];

  const buttons = [
    {
      label: t("videoCarousel.aboutUs") || "About Us",
      path: "/about",
      icon: <Info size={22} />,
    },
    {
      label: t("videoCarousel.donate") || "Donate",
      path: "/donation",
      icon: <Heart size={22} />,
    },
    {
      label: t("videoCarousel.events") || "Events",
      path: "/events",
      isScroll: true,
      scrollAction: scrollToEvents,
      icon: <Calendar size={22} />,
    },
    {
      label: t("videoCarousel.visitorsGuide") || "Visitor's Guide",
      path: "/visitors-guide",
      isScroll: true,
      scrollAction: scrollToVisitorsGuide,
      icon: <Map size={22} />,
    },
  ];

  return (
    <section className="w-full">
      {/* ✅ HERO SLIDER SECTION */}
      <div
        className="
          relative w-full overflow-hidden
          h-[350px] sm:h-[450px] md:h-[600px]
          lg:h-screen
        "
      >
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="w-full h-full hero-swiper"
        >
          {heroImages.map((src, idx) => (
            <SwiperSlide key={idx}>
              <div className="relative w-full h-full">
                <img
                  src={src}
                  alt={`Hero Banner ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .hero-swiper .swiper-pagination-bullet {
          background: white;
          opacity: 0.7;
          width: 8px;
          height: 8px;
          transition: all 0.3s ease;
        }
        .hero-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          width: 24px;
          border-radius: 4px;
          background: #ea580c;
        }
        @media (max-width: 640px) {
          .hero-swiper .swiper-pagination-bullet {
            width: 6px;
            height: 6px;
          }
          .hero-swiper .swiper-pagination-bullet-active {
            width: 16px;
          }
        }
      `}</style>

      {/* ✅ TRIBUTE IMAGE SECTION (Between Slider and 4 Navigations) */}
      <div className="w-full bg-white pt-8 sm:pt-12 px-4 flex justify-center">
        <div className="w-full max-w-[340px] sm:max-w-[460px] md:max-w-[540px] mx-auto">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl border border-[#8D2032]/15 bg-white transition-all duration-300 hover:shadow-3xl">
            <img
              src={tributeImg}
              alt="Bhavbhini Shraddhanjali - Shri Mahendrabhai Katargamwala"
              className="w-full h-auto object-contain block"
              loading="eager"
            />
          </div>
        </div>
      </div>

      {/* ✅ 4 BUTTONS SECTION (Below Hero Slider) */}
      <div className="w-full bg-white py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              {buttons.map((btn, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (btn.isScroll && btn.scrollAction) {
                      btn.scrollAction();
                    } else {
                      navigate(btn.path);
                    }
                  }}
                  className="
                    flex items-center justify-start gap-3 sm:gap-4
                    w-full h-[60px] sm:h-[70px]
                    bg-[#f97316] hover:bg-[#ea580c]
                    text-white px-5 sm:px-8
                    rounded-2xl sm:rounded-[24px]
                    text-xs sm:text-base md:text-lg
                    font-black uppercase tracking-tight
                    transition-all duration-300
                    shadow-[0_8px_20px_rgba(249,115,22,0.15)] hover:shadow-[0_15px_30px_rgba(249,115,22,0.25)]
                    border border-orange-400/20
                    active:scale-[0.97]
                    group cursor-pointer
                  "
                >
                  <div className="shrink-0 p-1.5 sm:p-2 rounded-full bg-white/20 group-hover:bg-white/30 text-white transition-colors duration-300">
                    {React.cloneElement(btn.icon, {
                      size: 18,
                      className: "sm:w-[22px] sm:h-[22px]",
                    })}
                  </div>
                  <span className="truncate">{btn.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoCarousel;
