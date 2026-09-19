import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Heart, ShieldCheck, ArrowRight, Sparkles, LayoutGrid, SlidersHorizontal } from "lucide-react";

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
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-[#8D2032]">
            Heritage & Historical Seva
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((src, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition transform hover:scale-[1.02] bg-white border border-gray-100"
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

  return (
    <section
      className="relative py-16 md:py-24 bg-[#fdfbf7] overflow-hidden"
      style={{
        backgroundImage: `radial-gradient(circle, rgba(141, 32, 50, 0.04) 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8D2032]/10 border border-[#8D2032]/20 text-[#8D2032] text-xs font-bold uppercase tracking-wider mb-3">
            {/* <Sparkles size={14} /> */}
            {t("charitableSection.badge") || "PUBLIC CHARITABLE SERVICES"}
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#8D2032] tracking-tight mb-4">
            {t("charitableSection.title") || "Charitable & Humanitarian Seva"}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
            {t("charitableSection.subtitle") ||
              "Shri Ambika Niketan Trust operates dedicated social welfare, healthcare, and educational institutions serving all citizens equally without any discrimination on grounds of religion, caste, gender, creed, or background."}
          </p>

          {/* Toggle View for User Experience */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                viewMode === "grid"
                  ? "bg-[#8D2032] text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <LayoutGrid size={14} />
              {t("charitableSection.allActivitiesGrid") || "All Activities (Grid)"}
            </button>
            <button
              onClick={() => setViewMode("carousel")}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                viewMode === "carousel"
                  ? "bg-[#8D2032] text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <SlidersHorizontal size={14} />
              {t("charitableSection.focusCarousel") || "Focus Carousel"}
            </button>
          </div>
        </div>

        {/* View 1: Comprehensive Grid (Displays all charitable activities clearly) */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {sevaItems.map((item) => (
              <div
                key={item.id}
                className={`group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${
                  item.isFeatured ? "ring-2 ring-[#8D2032]/20" : ""
                }`}
              >
                <div>
                  {/* Image container */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                    
                    {/* Badge */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#8D2032] text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                      {item.badge}
                    </div>

                    {/* Title overlay */}
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <h3 className="text-xl font-bold leading-snug drop-shadow-sm">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    {/* Non-discrimination inclusion tag */}
                    <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200/60 text-[11px] font-semibold px-2.5 py-1 rounded-lg mb-3">
                      <ShieldCheck size={13} className="text-emerald-600 flex-shrink-0" />
                      <span>{item.inclusionTag}</span>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="p-6 pt-0 flex items-center justify-between gap-3 border-t border-gray-50 mt-auto">
                  <Link
                    to={item.link}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#8D2032] text-[#8D2032] text-xs font-bold hover:bg-[#8D2032] hover:text-white transition-colors"
                  >
                    <span>{t("charitableSection.learnMore") || "Learn More"}</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to={item.donateLink}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#8D2032] text-white text-xs font-bold hover:bg-[#a32b3d] transition-colors shadow-sm"
                  >
                    <Heart size={14} />
                    <span>{t("charitableSection.supportBtn") || "Support"}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View 2: Focus Carousel */}
        {viewMode === "carousel" && (
          <div className="relative w-full max-w-[95%] md:max-w-[75%] mx-auto">
            <div className="relative w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              <div className="w-full h-[260px] sm:h-[360px] md:h-[450px] overflow-hidden relative">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/95 text-[#8D2032] font-bold text-xs px-3 py-1.5 rounded-full shadow-md">
                  {activeItem.badge}
                </div>
              </div>

              <div className="p-6 sm:p-8 md:p-10 text-center">
                <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  <ShieldCheck size={14} className="text-emerald-600" />
                  <span>{activeItem.inclusionTag}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#8D2032] mb-3">
                  {activeItem.title}
                </h3>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto mb-6">
                  {activeItem.description}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    to={activeItem.link}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#8D2032] text-white rounded-full text-xs sm:text-sm font-semibold hover:bg-[#a32b3d] transition-colors shadow-md"
                  >
                    <span>{t("charitableSection.learnMore") || "Explore Details"}</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    to={activeItem.donateLink}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-amber-500 text-white rounded-full text-xs sm:text-sm font-semibold hover:bg-amber-600 transition-colors shadow-md"
                  >
                    <Heart size={15} />
                    <span>{t("charitableSection.supportSeva") || "Support Seva"}</span>
                  </Link>
                </div>
              </div>

              {/* Prev / Next Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-3 top-1/3 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-black/40 backdrop-blur-md text-white rounded-full hover:bg-[#8D2032] transition-all"
                aria-label="Previous"
              >
                ‹
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-3 top-1/3 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-black/40 backdrop-blur-md text-white rounded-full hover:bg-[#8D2032] transition-all"
                aria-label="Next"
              >
                ›
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center mt-6 space-x-2">
              {sevaItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? "bg-[#8D2032] w-8" : "bg-[#8D2032]/30 w-2.5"
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Non-Discrimination Commitment Banner */}
        <div className="mt-14 bg-gradient-to-r from-[#8D2032] via-[#751625] to-[#5d111e] text-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10">
          <div className="space-y-2 text-center md:text-left max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-yellow-300 text-stone-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <ShieldCheck size={14} />
              {t("charitableSection.equalOpportunityGuarantee") || "Equal Opportunity Guarantee"}
            </div>
            <h4 className="text-xl sm:text-2xl font-bold">
              {t("charitableSection.servingHumanity") || "Serving Humanity Without Discrimination"}
            </h4>
            <p className="text-white/85 text-xs sm:text-sm leading-relaxed">
              {t("charitableSection.nonDiscriminationBanner") ||
                "All our welfare services, medical treatments, senior care, education, and nutrition programs are provided unconditionally to every individual irrespective of religion, caste, creed, or background."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0 w-full md:w-auto">
            <Link
              to="/non-discrimination-policy"
              onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
              className="inline-flex items-center justify-center gap-2 bg-white text-[#8D2032] font-bold px-5 py-3 rounded-2xl hover:bg-yellow-50 transition text-xs sm:text-sm shadow-md"
            >
              <span>{t("charitableSection.readPolicy") || "Read Trust Policy"}</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/gallery"
              onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
              className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/30 text-white font-bold px-5 py-3 rounded-2xl hover:bg-white/20 transition text-xs sm:text-sm"
            >
              <span>{t("charitableSection.viewAllMedia") || "Photos & Videos"}</span>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Seva;
