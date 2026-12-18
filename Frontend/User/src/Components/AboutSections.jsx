import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowRight, ArrowUpRight, Play, HeartHandshake, Eye, Activity, Leaf, GraduationCap, Stethoscope,
  Users,
} from "lucide-react";
import { gsap } from "gsap";
import { motion } from "motion/react";
import Reveal, { EASE } from "./ui/Reveal";
import { useSevaItems } from "./Seva";
import { STATS } from "./ui/ImpactStats";
import { PHOTOS, HERO_SLIDES } from "../config/photos";
import { TRUST_INFO } from "../config/trustInfo";

// About page sections below the hero: seva grid, legacy band, Pujya Bharti Maiya, what guides us,
// and the trust and its management. Copy is the trust's own.

const Eyebrow = ({ children, light = false }) => (
  <p className={`eyebrow ${light ? "!text-white/75" : ""}`}>
    {children}
  </p>
);

const stat = (key) => {
  const s = STATS.find((x) => x.key === key);
  return `${s.value.toLocaleString("en-IN")}${s.suffix || ""}`;
};

/* 1. Our seva: intro on the left, six seva cards on the right */
const SEVA_ICONS = {
  oldAgeHome: [HeartHandshake, "bg-blush text-brand-dark"],
  eyeHospital: [Eye, "bg-[#E7EEFB] text-[#3559A8]"],
  physiotherapy: [Activity, "bg-[#E6F4EA] text-[#2C7149]"],
  gaushala: [Leaf, "bg-[#FDF0DA] text-[#9A6412]"],
  school: [GraduationCap, "bg-[#EFE9FB] text-[#5F43A8]"],
  nursing: [Stethoscope, "bg-[#E1F3F5] text-[#1C6F7A]"],
};

const MANDALA_MASK = { maskImage: "url('/decoration 1.png')", WebkitMaskImage: "url('/decoration 1.png')", maskSize: "100% 100%", WebkitMaskSize: "100% 100%" };

// One seva card. On hover or keyboard focus a GSAP timeline lifts the card, washes it in the seva's
// tint from the icon outwards, tips the icon and fills the arrow; leaving plays it back.
// Only on devices that hover and when reduced motion is off.
const SevaTile = ({ item }) => {
  const [Icon, tint] = SEVA_ICONS[item.id];
  const root = useRef(null);
  useEffect(() => {
    const el = root.current;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap
        .timeline({ paused: true, defaults: { duration: 0.55, ease: "power3.out" } })
        .to(el, { y: -8 }, 0)
        .fromTo(q("[data-wash]"), { scale: 0.6, opacity: 0 }, { scale: 22, opacity: 0.6, duration: 0.8, ease: "power2.out" }, 0) // grows from the icon to cover the card
        .to(q("[data-icon]"), { scale: 1.12, rotation: -10, backgroundColor: "#ffffff", ease: "back.out(2.2)" }, 0)
        .to(q("[data-title]"), { color: "#C9283A", duration: 0.3 }, 0)
        .to(q("[data-arrow]"), { x: 4, backgroundColor: "#191919", color: "#ffffff", borderColor: "#191919", duration: 0.35 }, 0.05);
      const on = () => tl.timeScale(1).play();
      const off = () => tl.timeScale(1.4).reverse();
      el.addEventListener("mouseenter", on);
      el.addEventListener("mouseleave", off);
      el.addEventListener("focusin", on);
      el.addEventListener("focusout", off);
      return () => {
        el.removeEventListener("mouseenter", on);
        el.removeEventListener("mouseleave", off);
        el.removeEventListener("focusin", on);
        el.removeEventListener("focusout", off);
      };
    });
    return () => mm.revert();
  }, []);

  return (
    // phones: icon beside the text; from sm: icon on top, arrow at the foot
    <div ref={root} className="card relative isolate flex h-full gap-4 overflow-hidden p-5 sm:flex-col sm:gap-0 sm:p-6">
      <span data-wash className={`pointer-events-none absolute top-5 left-5 -z-10 size-12 rounded-full opacity-0 sm:top-6 sm:left-6 ${tint}`} aria-hidden="true" />
      {/* the quote card's half mandala, turned so its straight edge sits on the card's bottom: a dome
          across the full width. A mask lets it take this seva's colour. The inner box is the image's
          size before the quarter turn (179x355), so after turning it fills the dome box exactly. */}
      <span className={`pointer-events-none absolute inset-x-0 bottom-0 -z-10 aspect-[355/179] translate-y-[30%] opacity-[0.12] ${tint.split(" ")[1]}`} aria-hidden="true">
        <span className="absolute top-1/2 left-1/2 h-[198.3%] w-[50.42%] -translate-x-1/2 -translate-y-1/2 rotate-90 bg-current" style={MANDALA_MASK} />
      </span>
      <span data-icon className={`grid size-12 shrink-0 place-items-center rounded-full ${tint}`}>
        <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <div className="min-w-0 sm:mt-5 sm:mb-4">
        <h3 className="text-lg leading-snug font-bold">
          <Link data-title to={item.link} className="after:absolute after:inset-0 after:rounded-[20px]">{item.title}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted sm:mt-2 sm:line-clamp-3">{item.desc}</p>
      </div>
      {/* its own link (same page) above the card-wide link, so it can react to its own hover; the
          card link already takes keyboard focus, so this one is skipped by Tab and screen readers */}
      <Link data-arrow to={item.link} tabIndex={-1} aria-hidden="true" className="group/arrow relative z-10 mt-auto ml-auto hidden size-9 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border border-line text-ink sm:grid">
        {/* slide-through: this arrow leaves on the right while a second one slides in from the left */}
        <ArrowRight size={17} className="transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/arrow:translate-x-[190%]" />
        <ArrowRight size={17} className="absolute -translate-x-[190%] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/arrow:translate-x-0" />
      </Link>
    </div>
  );
};

const SevaGrid = () => {
  const { t } = useTranslation();
  const items = useSevaItems();
  return (
    <section className="section bg-white" aria-labelledby="about-seva-title">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14">
        <Reveal>
          <Eyebrow>{t("ui.sevaEyebrow")}</Eyebrow>
          <h2 id="about-seva-title" className="h-section mt-4">{t("charitableSection.title")}</h2>
          <p className="mt-5 leading-relaxed text-muted">{t("charitableSection.subtitle")}</p>
          <Link to="/donation" className="btn btn-dark mt-8">
            {t("ui.donateNow")} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item, i) => (
            <Reveal as="li" key={item.id} delay={(i % 3) * 0.06} className="h-full">
              <SevaTile item={item} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

/* 2. Legacy: full-bleed temple photo with a curved edge, story and real figures beside it */
const Legacy = () => {
  const { t } = useTranslation();
  const photo = HERO_SLIDES[1]; // the temple on the banks of the Tapi
  const facts = [
    [Eye, stat("eyePatients"), t("ui.impact.eyePatients")],
    [Users, stat("elders"), t("ui.impact.elders")],
    [Leaf, stat("cows"), t("ui.impact.cows")],
  ];
  return (
    <section className="overflow-hidden bg-cream" aria-labelledby="legacy-title">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[20rem] sm:min-h-[28rem] lg:min-h-full">
          <img
            src={photo.src}
            srcSet={photo.srcSet}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={photo.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover [clip-path:ellipse(120%_100%_at_50%_0%)] lg:[clip-path:ellipse(100%_130%_at_0%_40%)]"
          />
        </div>

        <Reveal className="px-4 py-14 sm:px-6 md:py-20 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pl-14">
          <Eyebrow>{t("ui.legacyEyebrow")}</Eyebrow>
          <h2 id="legacy-title" className="h-section mt-4">{t("ui.legacyTitle")}</h2>
          <div className="prose-seva mt-6">
            <p>{t("info.templeText1")}</p>
            <p>{t("info.bhartiText1")}</p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-3">
            {facts.map(([Icon, value, label]) => (
              <li key={label} className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-maroon shadow-[var(--shadow-card)]">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-lg leading-none font-extrabold text-ink tabular-nums">{value}</p>
                  <p className="mt-1.5 text-sm leading-snug text-muted">{label}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

/* 3. Pujya Bharti Maiya: story beside the video, then a quote and her photographs */
const BAA = ["/Baa/baa08.jpg", "/Baa/baa10.jpg", "/Baa/baa11.jpg"];

const VIDEO_ID = "ljM08Ljrhhs";
const VIDEO_TITLE = "Shri Ambika Niketan Temple – Pujya Bharti Maiya";

const BhartiMaiya = () => {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState(false);
  return (
    <section className="section bg-white" aria-labelledby="bharti-title">
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <Reveal>
            <Eyebrow><span className="capitalize">{t("inspiration.heading").toLowerCase()}</span></Eyebrow>
            <h2 id="bharti-title" className="h-section mt-4">{t("aboutPage.pujyaTitle")}</h2>
            <img src="/sau nu karo kalyan.png" alt="સૌનું કરો કલ્યાણ" className="mt-4 w-[12rem] md:w-[14rem]" />
            <div className="prose-seva mt-5">
              <p>{t("aboutUsPage.bm_p1")}</p>
              <p>{t("aboutUsPage.bm_p2")}</p>
              <p>{t("aboutUsPage.bm_p3")}</p>
            </div>
          </Reveal>
          {/* tall card: a temple photo with a play button; the player loads on click, in the same card */}
          <Reveal delay={0.1} className="relative aspect-video overflow-hidden rounded-[24px] bg-ink shadow-[var(--shadow-lift)] lg:aspect-[4/5]">
            {playing ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1`}
                title={VIDEO_TITLE}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${VIDEO_TITLE}`} className="group absolute inset-0 cursor-pointer">
                {/* sanctum photo zoomed in on Maa Ambika so her face shows clearly; it fills the tall card */}
                <img src={HERO_SLIDES[2].src} srcSet={HERO_SLIDES[2].srcSet} sizes="(min-width: 1024px) 75vw, 100vw" alt="" loading="lazy" className="h-full w-full origin-[50%_62%] scale-[1.9] object-cover transition-transform duration-700 group-hover:scale-[2]" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" aria-hidden="true" />
                <span className="absolute top-1/2 left-1/2 grid size-18 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-brand shadow-[var(--shadow-lift)] transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
                  <Play size={28} fill="currentColor" className="ml-1" />
                </span>
              </button>
            )}
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <Reveal as="li" className="relative isolate col-span-3 flex flex-col justify-between overflow-hidden rounded-[20px] bg-maroon p-6 text-white lg:col-span-1 lg:p-7">
            {/* half mandala, its straight edge flush with the card's right side */}
            <img src="/decoration 1.png" alt="" aria-hidden="true" className="pointer-events-none absolute top-1/2 right-0 -z-10 h-[115%] max-h-[22rem] -translate-y-1/2 opacity-[0.22] brightness-0 invert" />
            <span className="font-serif text-6xl leading-none text-white/40" aria-hidden="true">“</span>
            <blockquote className="mt-2 text-base leading-relaxed font-medium">{t("info.bhartiText2")}</blockquote>
            <p className="mt-5 text-sm font-bold text-white/75">{t("aboutPage.pujyaTitle")}</p>
          </Reveal>
          {BAA.map((src, i) => (
            <Reveal as="li" key={src} delay={0.05 * (i + 1)} className="overflow-hidden rounded-[20px] bg-line">
              <img src={src} alt={`${t("aboutPage.pujyaTitle")} ${i + 1}`} loading="lazy" className="aspect-[4/5] h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

/* 4. What guides us: staggered photos and real figures beside the text; vision, mission and
   philosophy are tabs that swap the text */
const GuidePhoto = ({ photo, className = "" }) => (
  <div className={`overflow-hidden rounded-[28px] bg-line ${className}`}>
    <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 1024px) 22vw, 45vw" alt="" loading="lazy" className="h-full w-full object-cover" />
  </div>
);

const GuideStat = ({ value, label, className = "" }) => (
  <div className={`flex flex-col justify-center rounded-[28px] border border-line bg-white p-5 sm:p-8 ${className}`}>
    <p className="text-[1.6rem] font-extrabold tracking-tight text-ink tabular-nums sm:text-4xl lg:text-5xl">{value}</p>
    <p className="mt-2 text-sm leading-snug text-muted sm:mt-3 sm:text-base">{label}</p>
  </div>
);

const Guides = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const panels = [
    { tab: t("ourVision.title"), title: t("ui.visionHeading"), paras: [t("ourVision.p1"), t("ourVision.p2"), t("ourVision.p3")] },
    { tab: t("ourMission.title"), title: t("ui.missionHeading"), paras: [t("ourMission.p1"), t("ourMission.p2"), t("ourMission.p3")] },
    { tab: t("ui.aboutPage.philosophyTab"), title: t("ui.aboutPage.philosophyHeading"), paras: [t("missionPhilosophy.text1"), t("missionPhilosophy.text2"), t("missionPhilosophy.text3")] },
  ];
  const p = panels[active];

  // arrow keys move between tabs, as screen-reader users expect from a tablist
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (active + step + panels.length) % panels.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="section bg-canvas" aria-labelledby="guides-title">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* two staggered columns: photo over figure, figure over photo */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <div className="grid gap-4 sm:gap-6">
            <Reveal><GuidePhoto photo={PHOTOS.mandir[0]} className="aspect-[4/5]" /></Reveal>
            <Reveal delay={0.1}><GuideStat value="1969" label={t("ui.impact.year")} className="sm:aspect-[4/3]" /></Reveal>
          </div>
          <div className="grid gap-4 sm:gap-6">
            <Reveal delay={0.05}><GuideStat value={stat("eyePatients")} label={t("ui.impact.eyePatients")} className="sm:aspect-[4/3]" /></Reveal>
            <Reveal delay={0.15}><GuidePhoto photo={PHOTOS.school[1]} className="aspect-[4/5]" /></Reveal>
          </div>
        </div>

        <Reveal>
          <div role="tablist" aria-label={t("ui.aboutPage.guideTabs")} className="flex flex-wrap gap-2" onKeyDown={onKey}>
            {panels.map((x, i) => (
              <button
                key={x.tab}
                ref={(el) => (tabs.current[i] = el)}
                id={`guide-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-controls="guide-panel"
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${active === i ? "bg-maroon text-white" : "bg-blush text-maroon hover:bg-maroon/15"}`}
              >
                {x.tab}
              </button>
            ))}
          </div>
          <motion.div
            key={active}
            id="guide-panel"
            role="tabpanel"
            aria-labelledby={`guide-tab-${active}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <h2 id="guides-title" className="mt-6 text-3xl leading-tight font-extrabold tracking-tight md:text-[2.6rem]">{p.title}</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-body">
              {p.paras.map((x) => <p key={x}>{x}</p>)}
            </div>
          </motion.div>
          <Link to="/donation" className="btn btn-primary mt-8 h-12 gap-2 px-7">
            {t("ui.donateNow")} <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

/* 5. The trust and its management, with the registration details */
const Trust = () => {
  const { t } = useTranslation();
  const label = (k) => t(k).replace(/:\s*$/, "");
  const facts = [
    [label("footer.regNumber"), TRUST_INFO.regNumber],
    [label("header.panNumber"), TRUST_INFO.panNumber],
    [label("header.charityId"), TRUST_INFO.charityId],
  ];
  return (
    <section className="section bg-white" aria-labelledby="trust-title">
      <div className="container-site grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal className="lg:sticky lg:top-28">
          {/* team photo, tall on desktop (fills the window beside the text). As on the temple-timings card,
              the sharp photo melts into a blurred, darkened copy of itself, which carries the details */}
          <div className="relative isolate aspect-[5/4] overflow-hidden rounded-[24px] bg-[#2f3a36] shadow-[var(--shadow-lift)] sm:aspect-[4/3] lg:aspect-auto lg:h-[min(calc(100vh-9rem),42rem)] lg:min-h-[28rem]">
            <img src="/trustee1.jpg" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-10 h-full w-full scale-125 object-cover object-bottom blur-2xl brightness-[0.4] saturate-150" />
            <img src="/trustee1.jpg" alt={t("management.title")} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover [mask-image:linear-gradient(to_bottom,black_58%,transparent_80%)]" />
            <dl className="absolute inset-x-0 bottom-0 grid grid-cols-3 gap-3 p-4 text-white sm:gap-4 sm:p-6">
              {facts.map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-[11px] font-semibold text-white/75 sm:text-xs">{k}</dt>
                  <dd className="text-xs font-bold break-all sm:text-[15px] sm:break-normal">{v}</dd>
                </div>
              ))}
              <p className="col-span-3 border-t border-white/20 pt-2.5 text-[11px] leading-snug text-white/75 sm:text-xs">{TRUST_INFO.regAct}</p>
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Eyebrow>{t("ui.footer.trustDetails")}</Eyebrow>
          <h2 id="trust-title" className="h-section mt-4">{t("info.trustTitle")}</h2>
          <div className="prose-seva mt-6">
            <p>{t("info.trustText1")}</p>
            <p>{t("info.trustText2")}</p>
            <p>{t("info.trustText4")}</p>
          </div>
          <h3 className="mt-10 text-2xl font-extrabold tracking-tight">{t("management.title")}</h3>
          <div className="prose-seva mt-4">
            <p>{t("management.p1")}</p>
            <p>{t("management.p2")}</p>
            <p>{t("management.p3")}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export { SevaGrid, Legacy, BhartiMaiya, Guides, Trust };
