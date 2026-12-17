import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal, { EASE } from "./Reveal";

// Photo gallery for a seva page: bento grid (1 large + 4 small + a full-width strip for 6 photos) + full-screen viewer.
// photos: [{ src, srcSet, alt }] from config/photos.js GALLERY.
const SevaPhotos = ({ photos, title }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(null); // index of the photo in the viewer, or null
  const n = photos.length;
  const go = (d) => setOpen((i) => (i + d + n) % n);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const label = (i) => `${photos[i].alt} ${i + 1}`;

  return (
    <section className="section bg-white" aria-labelledby="seva-photos-title">
      <div className="container-site">
        <SectionHeading eyebrow={t("ui.seva.photos")} title={<span id="seva-photos-title">{t("ui.seva.galleryTitle")}</span>} lead={title} />
        <ul className="mt-10 grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[12.5rem] md:grid-cols-4 md:gap-4 lg:auto-rows-[13.75rem]">
          {photos.map((p, i) => (
            <Reveal
              as="li"
              key={p.src}
              delay={(i % 4) * 0.06}
              className={i === 0 ? "col-span-2 row-span-2" : i === 5 ? "col-span-2 md:col-span-4" : ""}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`${t("ui.seva.openPhoto")}: ${label(i)}`}
                className="group relative block h-full w-full overflow-hidden rounded-[20px] bg-line"
              >
                <img
                  src={p.src}
                  srcSet={p.srcSet}
                  sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : i === 5 ? "100vw" : "(min-width: 768px) 25vw, 50vw"}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
                  <Expand size={16} />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            key="viewer"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={label(open)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={photos[open].src}
                src={photos[open].src}
                alt={label(open)}
                onClick={(e) => e.stopPropagation()}
                className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: EASE }}
              />
            </AnimatePresence>
            <button type="button" onClick={() => setOpen(null)} autoFocus aria-label={t("ui.seva.closePhoto")} className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white text-ink">
              <X size={22} />
            </button>
            {[
              { d: -1, Icon: ChevronLeft, pos: "left-3 sm:left-6", aria: t("ui.previous") },
              { d: 1, Icon: ChevronRight, pos: "right-3 sm:right-6", aria: t("ui.next") },
            ].map(({ d, Icon, pos, aria }) => (
              <button
                key={d}
                type="button"
                onClick={(e) => (e.stopPropagation(), go(d))}
                aria-label={aria}
                className={`absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-ink ${pos}`}
              >
                <Icon size={24} />
              </button>
            ))}
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/70">
              {open + 1} / {n}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default SevaPhotos;
