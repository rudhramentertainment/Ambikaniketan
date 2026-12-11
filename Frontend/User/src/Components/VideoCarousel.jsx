import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { ArrowRight, Check, Volume2, VolumeX } from "lucide-react";
import { EASE } from "./ui/Reveal";
import { ringBell, isBellMuted, setBellMuted } from "../utils/bellSound";

// Home hero: temple-arch frame (scalloped top, swinging bells, rotating mandalas), copy left, Maa Ambika photo right.
// Name kept from the old video carousel so Home's imports stay put.

const N = 9; // scallops across the arch
const W = 1000;
const H = 150;
// Cusps rise toward the centre so the scallops read as one arch.
const cusps = Array.from({ length: N + 1 }, (_, k) => {
  const x = (k * W) / N;
  return { x, y: 46 + 84 * (1 - Math.sin((Math.PI * x) / W)) };
});
const BUMP = 52;
const archPath = (dy = 0) =>
  `M0 ${H} L0 ${cusps[0].y + dy} ` +
  cusps
    .slice(0, -1)
    .map((a, k) => {
      const b = cusps[k + 1];
      const w = b.x - a.x;
      return `C ${a.x + w * 0.04} ${a.y - BUMP + dy}, ${b.x - w * 0.04} ${b.y - BUMP + dy}, ${b.x} ${b.y + dy}`;
    })
    .join(" ") +
  ` L${W} ${H} Z`;

const ARCH_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${archPath(0)}"/></svg>`;
const MASK = `url("data:image/svg+xml,${encodeURIComponent(ARCH_SVG)}"), linear-gradient(#000, #000)`;
// arch shape for the top --arch-h px, solid below (6px overlap avoids an anti-aliased seam line)
const ARCH_MASK = {
  WebkitMaskImage: MASK,
  maskImage: MASK,
  WebkitMaskSize: "100% var(--arch-h), 100% calc(100% - var(--arch-h) + 6px)",
  maskSize: "100% var(--arch-h), 100% calc(100% - var(--arch-h) + 6px)",
  WebkitMaskPosition: "top, bottom",
  maskPosition: "top, bottom",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
};

const Bell = () => (
  <svg viewBox="0 0 24 30" className="h-7 w-6 md:h-9 md:w-7" aria-hidden="true">
    <defs>
      <linearGradient id="bell-brass" x1="0" x2="1">
        <stop offset="0" stopColor="#B07A1F" />
        <stop offset="0.45" stopColor="#F2C14E" />
        <stop offset="1" stopColor="#A86E16" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="3" r="2.4" fill="none" stroke="#B07A1F" strokeWidth="1.4" />
    <path d="M12 5.5c-4.6 0-6.6 4.4-6.9 9.8-.2 3.4-1.4 6.1-3.1 7.7h20c-1.7-1.6-2.9-4.3-3.1-7.7-.3-5.4-2.3-9.8-6.9-9.8z" fill="url(#bell-brass)" />
    <rect x="1.5" y="22.6" width="21" height="2.6" rx="1.3" fill="#9A6414" />
    <circle cx="12" cy="27.4" r="2" fill="#9A6414" />
  </svg>
);

// Playback speed per bell, rising left to right, so each bell rings at its own pitch.
const RATES = [0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.15, 1.2];

// Rings and gives an extra swing on mouse hover or tap (click, so touch counts as the page "activation"
// browsers need before playing sound). The 0.5 s cooldown stops a back-and-forth sweep turning into noise.
const HangingBell = ({ rate }) => {
  const [hits, setHits] = React.useState(0);
  const last = React.useRef(0);
  const ring = () => {
    const now = performance.now();
    if (now - last.current < 500) return;
    last.current = now;
    ringBell(rate);
    setHits((h) => h + 1);
  };
  return (
    <motion.div
      key={hits}
      className="pointer-events-auto relative flex cursor-pointer flex-col items-center after:absolute after:-inset-x-3 after:-inset-y-1 after:content-['']"
      style={{ transformOrigin: "50% 0%" }}
      animate={hits ? { rotate: [0, 20, -15, 9, -4, 0] } : undefined}
      transition={{ duration: 1.1, ease: "easeOut" }}
      onPointerEnter={(e) => e.pointerType === "mouse" && ring()}
      onClick={ring}
    >
      <span className="h-6 w-px bg-[#B07A1F] md:h-9" />
      <Bell />
    </motion.div>
  );
};

// On/off for the bell sound. Turning it on plays one ring, so the visitor hears that it works
// (and the click itself unlocks audio in the browser).
const SoundToggle = () => {
  const { t } = useTranslation();
  const [muted, setMuted] = React.useState(isBellMuted);
  const toggle = () => {
    setBellMuted(!muted);
    setMuted(!muted);
    if (muted) ringBell();
  };
  const Icon = muted ? VolumeX : Volume2;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!muted}
      aria-label={t("ui.bellSound")}
      title={t("ui.bellSound")}
      className="absolute top-[calc(var(--arch-h)+0.5rem)] right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-ink/80 text-white shadow-lg backdrop-blur transition-colors hover:bg-ink sm:right-5"
    >
      <Icon size={20} aria-hidden="true" />
    </button>
  );
};

// Faint line mandala: petals + rings, rotated very slowly.
const Mandala = ({ className }) => (
  <motion.svg
    viewBox="-100 -100 200 200"
    className={`pointer-events-none absolute text-brand/[0.09] ${className}`}
    animate={{ rotate: 360 }}
    transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
    aria-hidden="true"
  >
    <g fill="none" stroke="currentColor" strokeWidth="0.6">
      {[96, 78, 40, 22].map((r) => (
        <circle key={r} r={r} />
      ))}
      {Array.from({ length: 16 }, (_, k) => (
        <ellipse key={`p${k}`} rx="12" ry="34" cy="-58" transform={`rotate(${k * 22.5})`} />
      ))}
      {Array.from({ length: 12 }, (_, k) => (
        <circle key={`d${k}`} r="5" cy="-88" transform={`rotate(${k * 30 + 15})`} />
      ))}
    </g>
  </motion.svg>
);

const Lotus = () => (
  <svg viewBox="0 0 40 28" className="h-7 w-10" aria-hidden="true">
    <g fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M20 26C14 20 14 9 20 2c6 7 6 18 0 24z" />
      <path d="M20 26c-6-2-12-8-13-16 6 1 11 7 13 16z" />
      <path d="M20 26c6-2 12-8 13-16-6 1-11 7-13 16z" />
    </g>
  </svg>
);

const VideoCarousel = () => {
  const { t } = useTranslation();
  const item = (k) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: 0.1 + k * 0.1 },
  });
  const checks = [t("ui.hero.check1"), t("ui.hero.check2")];

  return (
    <section className="bg-canvas px-2 pt-2 sm:px-3 sm:pt-3" aria-labelledby="hero-title">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#6d1725] via-maroon to-brand px-3 pb-3 sm:px-6 sm:pb-6 lg:px-10 lg:pb-8">
        {/* decorative rosettes on the frame */}
        <span className="absolute top-[86px] left-[3%] hidden h-6 w-6 rounded-full border border-white/40 md:block" aria-hidden="true" />
        <span className="absolute top-[86px] right-[3%] hidden h-6 w-6 rounded-full border border-white/40 md:block" aria-hidden="true" />

        {/* One white shape: its scalloped top is cut with a mask, so the mandalas run right up to the arch. */}
        <div className="relative [--arch-h:110px] sm:[--arch-h:130px] md:[--arch-h:150px]">
          {/* faint outline just above the white edge */}
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[var(--arch-h)] w-full" aria-hidden="true">
            <path d={archPath(-9)} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>

          <div className="relative overflow-hidden rounded-b-[22px] bg-white" style={ARCH_MASK}>
            <Mandala className="-right-40 -bottom-48 h-[680px] w-[680px] lg:top-[40px] lg:right-[-120px] lg:bottom-auto lg:h-[760px] lg:w-[760px]" />
            <Mandala className="-bottom-56 -left-48 hidden h-[520px] w-[520px] lg:block" />
            <SoundToggle />

            <div className="relative grid items-center gap-10 px-5 pt-[calc(var(--arch-h)+0.5rem)] pb-10 sm:px-10 md:pb-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:px-14 lg:pb-16 xl:px-20">
            <div>
              <motion.p {...item(0)} className="text-lg font-bold text-brand-dark md:text-xl">|| સૌનું કરો કલ્યાણ ||</motion.p>
              <motion.h1 {...item(1)} id="hero-title" className="mt-4 text-[2.2rem] leading-[1.08] font-extrabold tracking-tight sm:text-5xl xl:text-[3.6rem]">
                <span className="block text-ink">{t("ui.hero.line1")}</span>
                <span className="block text-brand">{t("ui.hero.line2")}</span>
              </motion.h1>
              <motion.p {...item(2)} className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                {t("ui.heroText")}
              </motion.p>
              <motion.div {...item(3)} className="mt-8 flex flex-wrap gap-3">
                <Link to="/donation" className="btn btn-primary btn-lg">
                  {t("ui.donateNow")}
                </Link>
                <a href="#seva" className="btn btn-outline h-14 rounded-xl px-8 text-base">
                  {t("ui.exploreSeva")} <ArrowRight size={18} aria-hidden="true" />
                </a>
              </motion.div>
              <motion.ul {...item(4)} className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[15px] text-body">
                {checks.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <Check size={18} className="shrink-0 text-brand" aria-hidden="true" /> {c}
                  </li>
                ))}
              </motion.ul>
            </div>

            {/* temple-arch photo with floating badge */}
            <motion.div
              className="relative order-first mx-auto mt-3 w-full max-w-[300px] lg:order-none lg:mt-0 sm:max-w-[400px] lg:max-w-[430px]"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            >
              <div className="absolute -inset-3 rounded-t-full rounded-b-[24px] border border-maroon/25 sm:-inset-4" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[20px] bg-ink">
                <img
                  src="/photos/hero/maa-ambika-1080.webp"
                  srcSet="/photos/hero/maa-ambika-1080.webp 1080w, /photos/hero/maa-ambika-1920.webp 1920w"
                  sizes="(min-width: 1024px) 430px, 90vw"
                  alt="Maa Ambika at Shri Ambika Niketan Temple"
                  className="h-full w-full object-cover object-[50%_30%]"
                />
              </div>
              <motion.div
                className="absolute -bottom-5 -left-4 rounded-2xl bg-white px-5 py-3 text-center shadow-[var(--shadow-lift)] sm:-left-8"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="text-3xl font-extrabold text-ink">1969</p>
                <p className="text-xs font-medium text-muted">{t("ui.hero.statLabel")}</p>
              </motion.div>
            </motion.div>
            </div>
          </div>

          {/* top layer, above the white shape: lotus + bells (all the same size and string length) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[var(--arch-h)]" aria-hidden="true">
            <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 md:top-0">
              <Lotus />
            </div>
            {cusps.slice(1, -1).map((c, k) => (
              <motion.div
                key={c.x}
                className={`absolute flex -translate-x-1/2 flex-col items-center ${k % 2 ? "hidden md:flex" : ""}`}
                style={{ left: `${(c.x / W) * 100}%`, top: `${(c.y / H) * 100}%`, transformOrigin: "50% 0%" }}
                animate={{ rotate: [-7, 7, -7] }}
                transition={{ duration: 2.6 + (k % 3) * 0.4, repeat: Infinity, ease: "easeInOut", delay: k * 0.25 }}
              >
                <HangingBell rate={RATES[k % RATES.length]} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoCarousel;
