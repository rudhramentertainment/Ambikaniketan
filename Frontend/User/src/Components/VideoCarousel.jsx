import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const reducedMotion =
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const VideoCarousel = ({ scrollToEvents, scrollToVisitorsGuide }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const heroImages = ["/ambemaa.jpg", "/droneshotbg.jpg", "/Mandir/mandir20.jpg"];

  const buttons = [
    { label: t("videoCarousel.aboutUs") || "About Us", path: "/about" },
    { label: t("videoCarousel.donate") || "Donate", path: "/donation" },
    { label: t("videoCarousel.events") || "Events", path: "/events", isScroll: true, scrollAction: scrollToEvents },
    { label: t("videoCarousel.visitorsGuide") || "Visitor's Guide", path: "/visitors-guide", isScroll: true, scrollAction: scrollToVisitorsGuide },
  ];
  const go = (btn) => (btn.isScroll && btn.scrollAction ? btn.scrollAction() : navigate(btn.path));
  const [about, donate, ...scrolls] = buttons;

  const facts = [
    t("visitorsGuide.morningAarti"),
    t("visitorsGuide.eveningAarti"),
    t("visitorsGuide.timings"),
  ];

  return (
    <>
    <section className="w-full">
      {/* Poster: the temple full-bleed, the head low and left on an ink scrim */}
      <div className="relative w-full overflow-hidden bg-ink min-h-[520px] h-[calc(100svh-12.5rem)] max-h-[880px]">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          loop={true}
          autoplay={reducedMotion ? false : { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          className="absolute inset-0 w-full h-full hero-swiper"
        >
          {heroImages.map((src, idx) => (
            <SwiperSlide key={idx}>
              <img src={src} alt={`Hero Banner ${idx + 1}`} className="w-full h-full object-cover" />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="poster-scrim pointer-events-none absolute inset-0 z-[2] hidden md:block" />
        <div className="poster-scrim-b pointer-events-none absolute inset-0 z-[2]" />
        <div className="pointer-events-none absolute inset-0 z-[2] bg-ink/40 md:hidden" />

        <div className="absolute inset-x-0 bottom-0 z-[3]">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16 pb-14 md:pb-20 text-paper">
            <h1 className="text-[clamp(2.75rem,7vw,6.5rem)] font-extrabold leading-[0.95] max-w-[14ch]">
              {t("info.templeTitle")}
            </h1>
            <p className="mt-5 max-w-[46ch] text-lg md:text-xl leading-snug text-paper/90">
              {t("footer.tagline")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={() => go(donate)}
                className="btn-primary min-h-12 px-7 text-base font-bold active:translate-y-px"
              >
                <span className="lowercase first-letter:uppercase inline-block">{donate.label}</span>
              </button>
              {[about, ...scrolls].map((btn) => (
                <button
                  key={btn.path}
                  type="button"
                  onClick={() => go(btn)}
                  className="min-h-11 text-base font-bold underline decoration-1 underline-offset-[6px] hover:decoration-2 hover:text-orange-200"
                >
                  <span className="lowercase first-letter:uppercase inline-block">{btn.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* The day at the temple, printed under the photograph */}
      <div className="bg-paper border-b border-rule">
        <ul className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16 grid grid-cols-1 md:grid-cols-[1fr_1fr_2fr_2fr]">
          {facts.map((f, i) => (
            <li key={i} className="py-5 md:px-6 md:first:pl-0 border-b md:border-b-0 md:border-l md:first:border-l-0 border-rule text-[0.9375rem] leading-snug">{f}</li>
          ))}
          <li className="py-5 md:px-6 md:border-l border-rule text-[0.9375rem] leading-snug">{t("contactPage.address")}</li>
        </ul>
      </div>

      <style>{`
        .hero-swiper .swiper-pagination { bottom: var(--space-lg) !important; left: auto !important; right: var(--gutter) !important; width: auto !important; }
        .hero-swiper .swiper-pagination-bullet { width: 8px; height: 8px; border-radius: 9999px; background: var(--color-paper); opacity: 0.6; transition: opacity var(--dur-short) var(--ease-out); }
        .hero-swiper .swiper-pagination-bullet-active { width: 24px; opacity: 1; background: var(--color-accent); }
      `}</style>
    </section>
    </>
  );
};

export default VideoCarousel;
