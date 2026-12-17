import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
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

// Rings and gives an extra swing on mouse hover or tap (click, so touch counts as the page "activation"
// browsers need before playing sound). The 0.5 s cooldown stops a back-and-forth sweep turning into noise.
const HangingBell = () => {
  const [hits, setHits] = React.useState(0);
  const last = React.useRef(0);
  const ring = () => {
    const now = performance.now();
    if (now - last.current < 500) return;
    last.current = now;
    ringBell();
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
      <span className="h-2 w-px bg-[#B07A1F]" />
      <Bell />
    </motion.div>
  );
};

// On/off for the bell sound, icon only, in the maroon corner above the last scallop (next to the bells it controls).
// Motion: the sound waves draw in when turned on and the cross draws in when muted; every real ring
// sends a ripple out of the button, so the visitor sees which control the sound belongs to.
// Turning it on plays one ring (the click also unlocks audio in the browser).
const SPEAKER = "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z";
const SoundToggle = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const [muted, setMuted] = React.useState(isBellMuted);
  const [rings, setRings] = React.useState(0);
  React.useEffect(() => {
    const onRing = () => setRings((r) => r + 1);
    window.addEventListener("bellring", onRing);
    return () => window.removeEventListener("bellring", onRing);
  }, []);
  const toggle = () => {
    setBellMuted(!muted);
    setMuted(!muted);
    if (muted) ringBell();
  };
  const draw = (show, delay = 0) => ({
    initial: false,
    animate: { pathLength: show ? 1 : 0, opacity: show ? 1 : 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.22, delay: show ? delay : 0, ease: "easeOut" },
  });
  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-pressed={!muted}
      aria-label={t("ui.bellSound")}
      title={t("ui.bellSound")}
      whileTap={reduce ? undefined : { scale: 0.9 }}
      className="absolute top-1.5 right-0 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors after:absolute after:-inset-1 after:content-[''] hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:top-2 sm:right-1 md:h-10 md:w-10"
    >
      {rings > 0 && !reduce && (
        <motion.span
          key={rings}
          className="pointer-events-none absolute inset-0 rounded-full border border-white/60"
          initial={{ scale: 1, opacity: 0.7 }}
          animate={{ scale: 1.7, opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          aria-hidden="true"
        />
      )}
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] md:h-5 md:w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={SPEAKER} />
        <motion.g key={rings} animate={rings && !reduce ? { x: [0, 1.5, 0] } : undefined} transition={{ duration: 0.5, ease: "easeOut" }}>
          <motion.path d="M16 9a5 5 0 0 1 0 6" {...draw(!muted)} />
          <motion.path d="M19.364 18.364a9 9 0 0 0 0-12.728" {...draw(!muted, 0.08)} />
        </motion.g>
        <motion.path d="M22 9l-6 6" {...draw(muted)} />
        <motion.path d="M16 9l6 6" {...draw(muted, 0.06)} />
      </svg>
    </motion.button>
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
    {/* Layered so nothing crosses: each petal ring sits between two circles, and the inner
        petals are offset half a step so their tips meet the outer petals' shared bases. */}
    <g fill="none" stroke="currentColor" strokeWidth="0.6" strokeLinejoin="round">
      {[96, 92, 84, 52, 30, 18].map((r) => (
        <circle key={r} r={r} />
      ))}
      {Array.from({ length: 32 }, (_, k) => (
        <circle key={`d${k}`} r="1.3" cy="-88" transform={`rotate(${k * 11.25})`} />
      ))}
      {Array.from({ length: 16 }, (_, k) => (
        <path key={`o${k}`} d="M-10.14 -51Q-9 -72 0 -84Q9 -72 10.14 -51" transform={`rotate(${k * 22.5})`} />
      ))}
      {Array.from({ length: 16 }, (_, k) => (
        <path key={`i${k}`} d="M-5.85 -29.42Q-5 -42 0 -52Q5 -42 5.85 -29.42" transform={`rotate(${k * 22.5 + 11.25})`} />
      ))}
      {Array.from({ length: 8 }, (_, k) => (
        <path key={`c${k}`} d="M-4.6 -6.4Q-4 -13 0 -18Q4 -13 4.6 -6.4" transform={`rotate(${k * 45})`} />
      ))}
      <circle r="3" />
    </g>
  </motion.svg>
);

// One decaying swing that comes to rest; replayed on hover.
const SWING = [0, -8, 7, -5, 3, -1.5, 0];


const VideoCarousel = () => {
  const { t } = useTranslation();
  const item = (k) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: 0.1 + k * 0.1 },
  });
  const checks = [t("ui.hero.check1"), t("ui.hero.check2")];

  return (
    <section className="bg-canvas px-2 pt-2 sm:px-3 sm:pt-3 lg:px-8" aria-labelledby="hero-title">
      {/* Fills the screen like the navbar. Heading and photo grow with the width (vw), and above 1920px rem grows too (index.css). */}
      <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#6d1725] via-maroon to-brand px-3 pb-3 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">

        {/* One white shape: its scalloped top is cut with a mask, so the mandalas run right up to the arch. */}
        <div className="relative [--arch-h:110px] sm:[--arch-h:130px] md:[--arch-h:9.375rem]">
          <div className="relative overflow-hidden rounded-b-[1.375rem] bg-white" style={ARCH_MASK}>
            <Mandala className="-bottom-48 -left-40 hidden h-[26.25rem] w-[26.25rem] lg:block" />

            <div className="relative grid items-center gap-10 px-5 pt-[calc(var(--arch-h)+0.5rem)] pb-10 sm:px-10 md:pb-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8 lg:px-12 lg:pb-16 2xl:grid-cols-[1.15fr_0.85fr] 2xl:px-16">
            <div>
              <motion.p {...item(0)} lang="gu" className="text-lg font-bold text-brand-dark md:text-xl">|| સૌનું કરો કલ્યાણ ||</motion.p>
              <motion.p {...item(0)} className="mt-1.5 text-sm font-medium text-muted">{t("ui.heroEyebrow")}</motion.p>
              <motion.h1 {...item(1)} id="hero-title" className="mt-4 text-[2.2rem] leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-5xl xl:text-[clamp(3.5rem,4vw,5rem)]">
                <span className="block text-ink">{t("ui.hero.line1")}</span>
                <span className="block text-brand">{t("ui.hero.line2")}</span>
              </motion.h1>
              <motion.p {...item(2)} className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg 2xl:max-w-2xl 2xl:text-xl 2xl:leading-relaxed">
                {t("ui.heroText")}
              </motion.p>
              <motion.div {...item(3)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to="/donation" className="btn btn-primary btn-lg w-full sm:w-auto">
                  {t("ui.donateNow")}
                </Link>
                <a href="#seva" className="btn btn-outline h-14 w-full rounded-xl px-8 text-base sm:w-auto">
                  {t("ui.exploreSeva")} <ArrowRight size="1.125rem" aria-hidden="true" />
                </a>
              </motion.div>
              <motion.ul {...item(4)} className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-base text-body">
                {checks.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <Check size="1.125rem" className="shrink-0 text-brand" aria-hidden="true" /> {c}
                  </li>
                ))}
              </motion.ul>
            </div>

            {/* temple-arch photo; on phones it comes before the text */}
            <motion.div
              className="relative mx-auto mt-4 w-full max-w-[260px] max-md:order-first sm:max-w-[340px] lg:mt-0 lg:max-w-[290px] xl:max-w-[clamp(19.375rem,min(22vw,42vh),26.25rem)]"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            >
              {/* zero-size anchor at the photo's centre keeps the mandala centred on it */}
              <div className="absolute top-1/2 left-1/2 [--m:560px] lg:[--m:600px] 2xl:[--m:48rem]" aria-hidden="true">
                <Mandala className="-top-[calc(var(--m)/2)] -left-[calc(var(--m)/2)] h-[var(--m)] w-[var(--m)]" />
              </div>
              <div className="absolute -inset-3 rounded-t-full rounded-b-[24px] border-[1.5px] border-gold sm:-inset-5" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[20px] bg-ink">
                <img
                  src="/photos/hero/maa-ambika-1080.webp"
                  srcSet="/photos/hero/maa-ambika-1080.webp 1080w, /photos/hero/maa-ambika-1920.webp 1920w"
                  sizes="(min-width: 1280px) 26vw, (min-width: 1024px) 370px, 90vw"
                  alt="Maa Ambika at Shri Ambika Niketan Temple"
                  className="h-full w-full object-cover object-[50%_30%]"
                />
              </div>
            </motion.div>
            </div>
          </div>

          <SoundToggle />

          {/* top layer, above the white shape: bells (all the same size and string length) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[var(--arch-h)]" aria-hidden="true">
            {cusps.slice(1, -1).map((c, k) => (
              <motion.div
                key={c.x}
                className={`pointer-events-auto absolute flex -translate-x-1/2 flex-col items-center ${k % 2 ? "hidden md:flex" : ""}`}
                style={{ left: `${(c.x / W) * 100}%`, top: `${(c.y / H) * 100}%`, transformOrigin: "50% 0%" }}
                animate={{ rotate: SWING }}
                transition={{ duration: 3, ease: "easeInOut", delay: 0.4 + k * 0.15 }}
                whileHover={{ rotate: SWING, transition: { duration: 1.6, ease: "easeInOut" } }}
              >
                <HangingBell />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default VideoCarousel;
