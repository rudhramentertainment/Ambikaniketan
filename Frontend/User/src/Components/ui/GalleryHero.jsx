import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { EASE } from "./Reveal";
import { PHOTOS, GALLERY } from "../../config/photos";

// Gallery page hero: centred heading + two rows of trust photos drifting in opposite directions.
const small = (p) => p.src.replace(/-(1280|1920)\.webp$/, (m, w) => (w === "1920" ? "-1080.webp" : "-640.webp"));
const ROW_1 = [...PHOTOS.mandir, ...GALLERY.gaushala.slice(0, 4)];
const ROW_2 = [...GALLERY.eye.slice(0, 3), ...GALLERY.school.slice(0, 3), ...GALLERY.oldage.slice(0, 2), ...GALLERY.physio.slice(0, 2), ...GALLERY.nursing.slice(0, 2)];

const Row = ({ photos, reverse, delay }) => (
  <motion.div
    className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: EASE, delay }}
  >
    {/* the list is rendered twice so the -50% loop is seamless; hover pauses it */}
    <ul className={`flex w-max gap-3 md:gap-4 animate-marquee hover:[animation-play-state:paused] ${reverse ? "[animation-direction:reverse]" : ""}`}>
      {[...photos, ...photos].map((p, i) => (
        <li key={i} aria-hidden={i >= photos.length} className={`shrink-0 overflow-hidden rounded-[20px] bg-line ${i % 3 === 1 ? "aspect-[4/5]" : "aspect-[3/2]"} h-40 sm:h-52 md:h-60`}>
          <img src={small(p)} alt={i < photos.length ? p.alt : ""} loading="lazy" className="h-full w-full object-cover" />
        </li>
      ))}
    </ul>
  </motion.div>
);

const GalleryHero = () => {
  const { t } = useTranslation();
  return (
    <section className="overflow-hidden bg-white pb-12 md:pb-16" aria-labelledby="gallery-hero-title">
      <div className="container-site pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-muted">
            <li><Link to="/" className="hover:text-ink">{t("header.home")}</Link></li>
            <li className="flex items-center gap-1.5">
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page" className="font-semibold text-ink">{t("header.gallery")}</span>
            </li>
          </ol>
        </nav>
        <motion.div
          className="mx-auto mt-6 max-w-4xl text-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="text-lg font-semibold text-ink md:text-xl">{t("header.gallery")}</p>
          <h1 id="gallery-hero-title" className="mt-3 text-[1.7rem] leading-[1.2] font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
            {t("charitableGallery.title")}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{t("charitableGallery.subtitle")}</p>
        </motion.div>
      </div>

      <div className="mt-10 space-y-3 md:mt-14 md:space-y-4">
        <Row photos={ROW_1} delay={0.2} />
        <Row photos={ROW_2} reverse delay={0.35} />
      </div>
    </section>
  );
};

export default GalleryHero;
