import React, { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Image slider with arrows, dots and arrow-key support.
// autoplay (ms): advance on its own; pauses on hover/focus and for reduced-motion users.
const PhotoSlider = ({ slides, alt, className = "aspect-[4/3]", autoplay = 0 }) => {
  const { t } = useTranslation();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const go = (d) => setI((p) => (p + d + slides.length) % slides.length);

  useEffect(() => {
    if (!autoplay || paused || reduce || slides.length < 2) return;
    // re-armed after every change (manual or automatic), so a click always gets a full interval
    const id = setTimeout(() => go(1), autoplay);
    return () => clearTimeout(id);
  }, [i, autoplay, paused, reduce, slides.length]);

  return (
    <div
      className={`group relative overflow-hidden rounded-[24px] bg-line ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={alt}
      tabIndex={0}
      onKeyDown={(e) => (e.key === "ArrowLeft" ? go(-1) : e.key === "ArrowRight" ? go(1) : null)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt={`${alt} ${idx + 1}`}
          loading={idx === 0 ? "eager" : "lazy"}
          aria-hidden={idx !== i}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${idx === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {slides.length > 1 && (
        <>
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/50 to-transparent p-4">
            <div className="flex gap-1.5">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setI(idx)}
                  aria-label={`${t("ui.slide")} ${idx + 1}`}
                  aria-current={idx === i}
                  className={`relative h-2 rounded-full transition-all after:absolute after:-inset-x-1.5 after:-inset-y-4 after:content-[''] ${idx === i ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label={t("ui.previous")} className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink hover:bg-white">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={t("ui.next")} className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink hover:bg-white">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PhotoSlider;
