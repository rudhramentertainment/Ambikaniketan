import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Heart, ShieldCheck, LayoutGrid, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";

const Seva = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const isGalleryPage = location.pathname === "/gallery";

  // Gallery static images
  const images = [
    "/Gallery/1992 Ambikaniketan Mandir 24th Anniversary10.jpg",
    "/Gallery/1992 Ambikaniketan Mandir 24th Anniversary15.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening07.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening10.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening11.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening12.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening14.jpg",
    "/Gallery/Ranitalav Opening - Diagnostic Hospital05.jpg",
    "/Gallery/Ranitalav Opening - Diagnostic Hospital07.jpg",
    "/Gallery/Ranitalav Opening - Diagnostic Hospital08.jpg",
  ];

  // Comprehensive charitable activities data with non-discrimination focus
  const sevaItems = [
    {
      id: "oldAgeHome",
      title: t("sevaCards.oldAgeHome") || "Ananddham Old Age Home",
      image: "/Vriddhashram/veiddhashram70.jpg",
      badge: t("charitableSection.cards.oldAgeBadge") || "Elderly Care",
      inclusionTag: t("charitableSection.cards.oldAgeTag") || "Serving All Elders Irrespective of Religion or Caste",
      description: t("charitableSection.cards.oldAgeDesc") || "Home to nearly 75 senior citizens providing dignified shelter, complete medical care, nutrition, and companionship in an atmosphere of warmth and unconditional respect.",
      link: "/oldagehome",
      donateLink: "/oldagehomedonation",
      isFeatured: true,
    },
    {
      id: "eyeHospital",
      title: t("sevaCards.eyeHospital") || "K.P. Sanghvi Eye Institute",
      image: "/Eye/eye hospita89.jpg",
      badge: t("charitableSection.cards.eyeBadge") || "Healthcare",
      inclusionTag: t("charitableSection.cards.eyeTag") || "Universal & Subsidized Eye Care For All",
      description: t("charitableSection.cards.eyeDesc") || "Modern ophthalmic hospital offering cataract surgeries, retina care, diagnostic screenings, and free eye camps to prevent preventable blindness for all sections of society.",
      link: "/eyehospital",
      donateLink: "/eyehospitaldonation",
      isFeatured: true,
    },
    {
      id: "physiotherapy",
      title: t("sevaCards.physiotherapy") || "Physiotherapy Centre",
      image: "/Physio/physiotherapy46.jpg",
      badge: t("charitableSection.cards.physioBadge") || "Rehabilitation",
      inclusionTag: t("charitableSection.cards.physioTag") || "Accessible Physical Rehabilitation",
      description: t("charitableSection.cards.physioDesc") || "Equipped with advanced therapeutic modalities, treating neuro-muscular conditions, joint pain, paralysis, and post-operative mobility issues for patients from all walks of life.",
      link: "/physiotherapy",
      donateLink: "/physiotherapydonation",
      isFeatured: false,
    },
    {
      id: "school",
      title: t("sevaCards.school") || "Secondary & Higher Secondary School",
      image: "/School/school00.jpg",
      badge: t("charitableSection.cards.schoolBadge") || "Inclusive Education",
      inclusionTag: t("charitableSection.cards.schoolTag") || "Empowering Students of All Communities",
      description: t("charitableSection.cards.schoolDesc") || "Imparting quality academic education, sports training, and moral values to underprivileged children, fostering bright futures without any cultural or economic bias.",
      link: "/school",
      donateLink: "/schooldonation",
      isFeatured: false,
    },
    {
      id: "nursing",
      title: t("sevaCards.nursing") || "School of Nursing",
      image: "/Nursing/nursing08.jpg",
      badge: t("charitableSection.cards.nursingBadge") || "Vocational Training",
      inclusionTag: t("charitableSection.cards.nursingTag") || "Healthcare Empowerment For Youth",
      description: t("charitableSection.cards.nursingDesc") || "Professional healthcare education preparing dedicated and compassionate nurses who serve in hospitals, medical camps, and community health centers across Gujarat.",
      link: "/nursinghospital",
      donateLink: "/nursinghospitaldonation",
      isFeatured: false,
    },
    {
      id: "gaushala",
      title: t("sevaCards.gaushala") || "Gaushala & Animal Welfare",
      image: "/Gaushala/Gaushala new43.jpg",
      badge: t("charitableSection.cards.gaushalaBadge") || "Animal Welfare",
      inclusionTag: t("charitableSection.cards.gaushalaTag") || "Humane Shelter & Medical Protection",
      description: t("charitableSection.cards.gaushalaDesc") || "Nurturing over 140 Gir cows and rescued animals with nutritious fodder, regular veterinary treatment, clean shelters, and peaceful lifetime care.",
      link: "/gaushala",
      donateLink: "/gaushaladonation",
      isFeatured: false,
    },
  ];

  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'carousel'
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? sevaItems.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === sevaItems.length - 1 ? 0 : prev + 1));
  };

  const activeItem = sevaItems[currentIndex];

  if (isGalleryPage) {
    return (
      <section className="relative py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-ink">
            Heritage & Historical Seva
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((src, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition transform bg-white border border-gray-100"
              >
                <img
                  src={src}
                  alt={`Heritage Seva ${idx + 1}`}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const primaryBtn = "inline-flex items-center justify-center gap-2 min-h-11 px-5 btn-primary font-bold active:translate-y-px";
  const textLink = "inline-flex items-center min-h-11 text-ink font-bold underline underline-offset-4 decoration-1 hover:text-accent";
  const toggleBtn = (on) =>
    `inline-flex items-center gap-2 min-h-11 px-4 whitespace-nowrap text-sm font-bold border ${
      on ? "bg-accent text-accent-ink border-accent" : "bg-paper text-ink-2 border-rule-2 hover:border-orange-300 hover:text-ink"
    }`;

  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">

        {/* Section head: the rule, the heading left, the standfirst and the view switch right */}
        <div className=" grid gap-6 lg:grid-cols-12 mb-12 md:mb-16">
          <h2 className="lg:col-span-6 text-3xl md:text-4xl font-extrabold text-ink">
            {t("charitableSection.title") || "Charitable & Humanitarian Seva"}
          </h2>
          <div className="lg:col-span-6 lg:pt-2">
            <p className="text-lg text-ink-2 leading-relaxed max-w-[60ch]">
              {t("charitableSection.subtitle") ||
                "Shri Ambika Niketan Trust operates dedicated social welfare, healthcare, and educational institutions serving all citizens equally without any discrimination on grounds of religion, caste, gender, creed, or background."}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-6" role="group">
              <button type="button" onClick={() => setViewMode("grid")} aria-pressed={viewMode === "grid"} className={toggleBtn(viewMode === "grid")}>
                <LayoutGrid size={16} aria-hidden="true" />
                {t("charitableSection.allActivitiesGrid") || "All Activities (Grid)"}
              </button>
              <button type="button" onClick={() => setViewMode("carousel")} aria-pressed={viewMode === "carousel"} className={toggleBtn(viewMode === "carousel")}>
                <SlidersHorizontal size={16} aria-hidden="true" />
                {t("charitableSection.focusCarousel") || "Focus Carousel"}
              </button>
            </div>
          </div>
        </div>

        {/* View 1: every seva in a three-across index */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {sevaItems.map((item) => (
              <article key={item.id} className="flex flex-col min-w-0">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-paper-3">
                  <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <p className="mt-5 text-sm text-muted">{item.badge}</p>
                <h3 className="mt-1 text-2xl font-extrabold text-ink leading-tight">
                  {item.title}
                </h3>
                <p className="mt-3 flex items-start gap-2 text-sm text-accent">
                  <ShieldCheck size={16} aria-hidden="true" className="mt-0.5 flex-shrink-0" />
                  <span>{item.inclusionTag}</span>
                </p>
                <p className="mt-3 text-base text-ink-2 leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-auto pt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link to={item.donateLink} className={primaryBtn}>
                    <Heart size={16} aria-hidden="true" />
                    <span>{t("charitableSection.supportBtn") || "Support"}</span>
                  </Link>
                  <Link to={item.link} className={textLink}>
                    {t("charitableSection.learnMore") || "Learn More"}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* View 2: one seva at a time, photograph left, text right */}
        {viewMode === "carousel" && (
          <div>
            <article className="grid gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-paper-3">
                <img src={activeItem.image} alt={activeItem.title} className="w-full h-full object-cover" />
              </div>
              <div className="lg:col-span-5 min-w-0">
                <p className="text-sm text-muted">{activeItem.badge}</p>
                <h3 className="mt-1 text-2xl md:text-3xl font-extrabold text-ink leading-tight">
                  {activeItem.title}
                </h3>
                <p className="mt-4 flex items-start gap-2 text-sm text-accent">
                  <ShieldCheck size={16} aria-hidden="true" className="mt-0.5 flex-shrink-0" />
                  <span>{activeItem.inclusionTag}</span>
                </p>
                <p className="mt-4 text-lg text-ink-2 leading-relaxed max-w-[60ch]">
                  {activeItem.description}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link to={activeItem.donateLink} className={primaryBtn}>
                    <Heart size={16} aria-hidden="true" />
                    <span>{t("charitableSection.supportSeva") || "Support Seva"}</span>
                  </Link>
                  <Link to={activeItem.link} className={textLink}>
                    {t("charitableSection.learnMore") || "Explore Details"}
                  </Link>
                </div>
              </div>
            </article>

            {/* Previous, position, next */}
            <div className="mt-10 border-t border-rule pt-6 flex items-center gap-4">
              <button type="button" onClick={prevSlide} aria-label="Previous" className="slider-arrow">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" onClick={nextSlide} aria-label="Next" className="slider-arrow">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
              <div className="flex items-center gap-1">
                {sevaItems.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={item.title}
                    aria-current={currentIndex === idx}
                    className="group inline-flex h-11 w-9 items-center justify-center"
                  >
                    <span className="slider-dot" data-active={(currentIndex === idx) || undefined} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* The trust's commitment, set as a closing statement on ink */}
        <div className="mt-20 md:mt-28 band-saffron rounded-2xl px-6 py-10 sm:px-10 md:px-14 md:py-14 grid gap-8 lg:grid-cols-12 items-end">
          <div className="lg:col-span-8">
            <h3 className="text-2xl md:text-3xl font-extrabold text-paper leading-tight max-w-[24ch]">
              {t("charitableSection.servingHumanity") || "Serving Humanity Without Discrimination"}
            </h3>
            <p className="mt-4 text-paper/85 text-base md:text-lg leading-relaxed max-w-[62ch]">
              {t("charitableSection.nonDiscriminationBanner") ||
                "All our welfare services, medical treatments, senior care, education, and nutrition programs are provided unconditionally to every individual irrespective of religion, caste, creed, or background."}
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-white">
              <ShieldCheck size={16} aria-hidden="true" />
              {t("charitableSection.equalOpportunityGuarantee") || "Equal Opportunity Guarantee"}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-x-6 gap-y-3">
            <Link
              to="/non-discrimination-policy"
              onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
              className="inline-flex items-center justify-center min-h-11 px-5 rounded-[var(--radius-control)] bg-paper text-orange-800 font-bold shadow-sm hover:bg-orange-50"
            >
              {t("charitableSection.readPolicy") || "Read Trust Policy"}
            </Link>
            <Link
              to="/gallery"
              onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
              className="inline-flex items-center min-h-11 text-paper font-bold underline underline-offset-4 decoration-1 hover:text-orange-100"
            >
              {t("charitableSection.viewAllMedia") || "Photos & Videos"}
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Seva;
