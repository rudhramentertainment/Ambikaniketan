import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { EASE } from "./Reveal";

// About page hero: centred heading + a row of five photos (tall outer, medium, short centre).
// Side photos get a folder-tab notch on their outer edge, drawn as an objectBoundingBox clip path
// whose corner radii are corrected for each card's aspect ratio so they stay circular.
const R = 0.075; // corner radius, as a fraction of the card width
const TAB_H = 0.1; // how far the tab rises above the body, fraction of width
const TAB_W = 0.5; // tab width, fraction of width
const STEP = 0.13; // width of the curved step from tab down to body

const tabPath = (aspect, side) => {
  const rx = R;
  const ry = R * aspect;
  const th = TAB_H * aspect;
  const tw = TAB_W;
  // drawn with the tab on the left; mirrored for the right
  const pts = [
    ["M", 0, ry], ["Q", 0, 0, rx, 0],
    ["L", tw - rx, 0],
    ["C", tw + STEP * 0.45, 0, tw + STEP * 0.15, th, tw + STEP, th],
    ["L", 1 - rx, th], ["Q", 1, th, 1, th + ry],
    ["L", 1, 1 - ry], ["Q", 1, 1, 1 - rx, 1],
    ["L", rx, 1], ["Q", 0, 1, 0, 1 - ry],
  ];
  const fx = (x) => (side === "right" ? 1 - x : x);
  return (
    pts
      .map(([cmd, ...n]) => cmd + " " + n.map((v, i) => (i % 2 === 0 ? fx(v) : v).toFixed(4)).join(" "))
      .join(" ") + " Z"
  );
};

const CARDS = [
  { src: "/photos/gaushala/gaushala-03-1280.webp", alt: "A Gir cow at the trust's gaushala", aspect: 0.53, tab: "left" },
  { src: "/photos/eye/gallery-03-1280.webp", alt: "Patient care at K.P. Sanghvi Eye Institute", aspect: 0.74, tab: "left" },
  { src: "/photos/hero/school-1080.webp", alt: "Students at the trust's school", aspect: 1.27, tab: null },
  { src: "/photos/oldage/oldage-01-1280.webp", alt: "A celebration at Ananddham old age home", aspect: 0.74, tab: "right" },
  { src: "/photos/physio/physio-02-1280.webp", alt: "Child therapy at the physiotherapy centre", aspect: 0.53, tab: "right" },
];

const AboutHero = () => {
  const { t } = useTranslation();

  return (
    <section className="overflow-hidden bg-white pb-12 md:pb-16" aria-labelledby="about-hero-title">
      {/* clip paths for the tabbed cards (desktop only) */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          {CARDS.map((c, i) =>
            c.tab ? (
              <clipPath key={i} id={`about-tab-${i}`} clipPathUnits="objectBoundingBox">
                <path d={tabPath(c.aspect, c.tab)} />
              </clipPath>
            ) : null
          )}
        </defs>
      </svg>

      <div className="container-site pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-muted">
            <li><Link to="/" className="hover:text-ink">{t("header.home")}</Link></li>
            <li className="flex items-center gap-1.5">
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page" className="font-semibold text-ink">{t("header.aboutUs")}</span>
            </li>
          </ol>
        </nav>

        <motion.div
          className="mx-auto mt-6 max-w-4xl text-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="eyebrow md:text-base">{t("header.aboutUs")}</p>
          <h1 id="about-hero-title" className="mt-3 text-[1.75rem] leading-[1.2] font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
            {t("ui.aboutHero.title")}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{t("footer.tagline")}</p>
        </motion.div>
      </div>

      {/* phones: the school photo wide on top, the other four in a 2×2 grid; tablets: the school photo
          beside that grid; desktop: the stepped five-photo row rising beside the text */}
      <ul className="container-site mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-4 lg:-mt-20 lg:max-w-[90rem] lg:grid-cols-[1fr_1fr_1.2fr_1fr_1fr] lg:items-end lg:gap-4 lg:px-8">
        {CARDS.map((c, i) => (
          <motion.li
            key={c.src}
            className={c.tab ? "" : "order-first col-span-2 sm:row-span-2 lg:order-none lg:col-span-1 lg:row-span-1 lg:mb-10"}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.25 + Math.abs(i - 2) * 0.12 }}
          >
            {/* class names can't be built dynamically for Tailwind, so the per-card clip path and aspect go through CSS variables */}
            <div
              className={`overflow-hidden rounded-[18px] bg-line sm:rounded-[22px] lg:h-auto lg:aspect-[var(--card-aspect)] ${c.tab ? "aspect-[4/3] lg:rounded-none lg:[clip-path:var(--card-clip)]" : "aspect-[16/10] sm:aspect-auto sm:h-full lg:rounded-[24px]"}`}
              style={{ "--card-aspect": c.aspect, "--card-clip": c.tab ? `url(#about-tab-${i})` : "none" }}
            >
              <img src={c.src} alt={c.alt} loading={i === 2 ? "eager" : "lazy"} className="h-full w-full object-cover" />
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default AboutHero;
