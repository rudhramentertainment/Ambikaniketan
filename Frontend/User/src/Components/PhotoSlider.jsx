import React, { useId } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// The site's one photo slider (the Temple gallery): heading left, arrows top-right,
// the next photo peeking, dots below. slides: [{ src, alt, title?, description? }]
const PhotoSlider = ({ heading, slides, className = "bg-paper-2 py-16 md:py-24" }) => {
  // Unique selectors so two sliders on one page never drive each other.
  const key = "ps" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const arrow = "slider-arrow select-none";

  return (
    <section className={`${className} overflow-hidden`}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className={`${heading ? "mb-10" : "mb-6"} flex items-end justify-between gap-6`}>
          <div className="min-w-0">{heading}</div>
          <div className="flex shrink-0 gap-2">
            <button type="button" className={`${key}-prev ${arrow}`} aria-label="Previous slide">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className={`${key}-next ${arrow}`} aria-label="Next slide">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Pagination, Navigation]}
          slidesPerView={1.1}
          spaceBetween={16}
          breakpoints={{
            768: { slidesPerView: 1.4, spaceBetween: 24 },
            1280: { slidesPerView: 1.6, spaceBetween: 32 },
          }}
          loop={slides.length >= 4}
          navigation={{ prevEl: `.${key}-prev`, nextEl: `.${key}-next` }}
          pagination={{ clickable: true, el: `.${key}-dots` }}
          className="!overflow-visible"
        >
          {slides.map((s, idx) => (
            <SwiperSlide key={idx}>
              <div className="aspect-[3/2] w-full overflow-hidden rounded-2xl bg-paper-3">
                <img src={s.src} alt={s.alt} loading="lazy" className="w-full h-full object-cover" />
              </div>
              {(s.title || s.description) && (
                <div className="mt-4 max-w-[60ch]">
                  {s.title && <h3 className="text-xl font-bold text-ink">{s.title}</h3>}
                  {s.description && <p className="mt-1 text-base text-ink-2 leading-relaxed">{s.description}</p>}
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
        <div className={`${key}-dots custom-swiper-pagination mt-8`}></div>
      </div>
    </section>
  );
};

export default PhotoSlider;
