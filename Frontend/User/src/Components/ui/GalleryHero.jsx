import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { gsap } from "gsap";
import { ChevronRight } from "lucide-react";
import { PHOTOS, GALLERY } from "../../config/photos";

// Gallery page hero: centred heading over a curved wall of trust photos that turns slowly.
// The photos sit on the inside of a ring with the viewer at its centre, so one rotation
// moves everything and loops seamlessly. --r is both the ring radius and the perspective.
const WALL = [0, 1, 2].flatMap((i) =>
  [PHOTOS.mandir, GALLERY.gaushala, GALLERY.school, GALLERY.oldage, GALLERY.eye, GALLERY.physio, GALLERY.nursing].map((set) => set[i])
);
const STEP = 360 / WALL.length;

const GalleryHero = () => {
  const { t } = useTranslation();
  const ring = useRef(null);

  useEffect(() => {
    const cards = [...ring.current.children];
    // hide photos beside and behind the viewer: they are off screen, and some browsers draw them distorted
    const cull = () => {
      const turn = gsap.getProperty(ring.current, "rotationY");
      cards.forEach((card, i) => {
        card.style.visibility = Math.cos(((i * STEP + turn) * Math.PI) / 180) > 0.3 ? "visible" : "hidden";
      });
    };
    cull();
    const mm = gsap.matchMedia();
    mm.add({ motion: "(prefers-reduced-motion: no-preference)", phone: "(max-width: 767px)" }, ({ conditions }) => {
      if (!conditions.motion) return;
      const duration = conditions.phone ? 50 : 100; // seconds per full turn
      const spin = gsap.to(ring.current, { rotationY: 360, duration, ease: "none", repeat: -1, onUpdate: cull });
      gsap.from(spin, { timeScale: 12, duration: 2.4, ease: "power3.out" }); // sweeps in, then settles
    });
    return () => mm.revert();
  }, []);

  return (
    // Fills the screen below the 109px header. --r also shrinks with screen height: 500px is the header, text,
    // button and padding; 0.53 is how much of --r the photo strip takes up. Spare height goes around the strip.
    <section
      className="flex min-h-[calc(100svh-6.8125rem)] flex-col justify-between overflow-hidden bg-cream pb-7 [--r:clamp(20rem,min(80vw+11.25rem,(100svh-31.25rem)/0.53),62.5rem)] lg:[--r:clamp(20rem,min(48vw,(100svh-31.25rem)/0.53),62.5rem)]"
      aria-labelledby="gallery-hero-title"
    >
      <div className="container-site relative pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-muted">
            <li><Link to="/" className="hover:text-ink">{t("header.home")}</Link></li>
            <li className="flex items-center gap-1.5">
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page" className="font-semibold text-ink">{t("header.gallery")}</span>
            </li>
          </ol>
        </nav>
        <div className="animate-fade-up mx-auto mt-6 max-w-3xl text-center md:mt-0">
          <p className="chip text-sm">{t("charitableGallery.badge")}</p>
          <h1 id="gallery-hero-title" className="h-display mt-3">{t("charitableGallery.title")}</h1>
          <p className="lead mx-auto mt-4 max-w-2xl">{t("charitableGallery.subtitle")}</p>
        </div>

        {/* handwritten note pointing at the photos */}
        <div className="animate-fade-up absolute right-8 bottom-5 hidden text-ink [animation-delay:0.5s] xl:block" aria-hidden="true">
          <p className="rotate-6 font-hand text-2xl">{t("ui.seva.galleryTitle")}</p>
          <svg viewBox="0 0 90 70" className="mt-1 ml-10 w-20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6c38-4 74 10 70 34-2 12-12 19-24 24M62 66l-13-2 7-12" />
          </svg>
        </div>
      </div>

      {/* no overflow clipping here: edge photos grow taller than this box on wide screens; the section trims the sides */}
      <div className="-mt-[calc(var(--r)*0.05)] h-[calc(var(--r)*0.64)] shrink-0 [perspective:var(--r)]">
        {/* depth lives on this wrapper: GSAP would freeze it in px and break on resize */}
        <div className="h-full [transform-style:preserve-3d] [transform:translateZ(var(--r))]">
          <ul ref={ring} className="grid h-full place-items-center [transform-style:preserve-3d]">
            {WALL.map((p, i) => (
              <li key={p.src} className="[grid-area:1/1]" style={{ transform: `rotateY(${i * STEP}deg) translateZ(calc(var(--r) * -1))` }}>
                <img
                  src={p.src}
                  srcSet={p.srcSet}
                  sizes="(min-width: 768px) 360px, 200px"
                  alt={p.alt}
                  decoding="async"
                  className="aspect-[2/3] w-[calc(var(--r)*0.27)] max-w-none rounded-[20px] bg-line object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* lifted into the curve of the photos */}
      <div className="relative mx-auto -mt-[calc(var(--r)*0.06)] w-fit">
        <a href="#gallery-media" className="btn btn-primary">{t("charitableSection.viewAllMedia")}</a>
      </div>
    </section>
  );
};

export default GalleryHero;
