import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Eye, Heart, Video, Image, X, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";

const CharitableMediaGallery = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("all");
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const mediaItems = [
    // Old Age Home
    {
      id: 1,
      category: "oldage",
      type: "image",
      src: "/Vriddhashram/veiddhashram70.jpg",
      title: "Ananddham Senior Residents",
      facility: "Old Age Home",
      caption: "Providing peaceful, respectful living, nutritious meals, and healthcare to senior citizens of all communities.",
    },
    {
      id: 2,
      category: "oldage",
      type: "image",
      src: "/Vriddhashram/veiddhashram64.jpg",
      title: "Daily Companionship & Care",
      facility: "Old Age Home",
      caption: "Caring staff ensuring the health, happiness, and daily comfort of elderly residents.",
    },
    {
      id: 3,
      category: "oldage",
      type: "image",
      src: "/Vriddhashram/veiddhashram68.jpg",
      title: "Recreational & Wellness Spaces",
      facility: "Old Age Home",
      caption: "Clean, peaceful surroundings where elders live with dignity and fellowship.",
    },
    {
      id: 4,
      category: "oldage",
      type: "image",
      src: "/Vriddhashram/veiddhashram72.jpg",
      title: "Senior Care Gathering",
      facility: "Old Age Home",
      caption: "Fostering community warmth and collective companionship among senior citizens.",
    },

    // Eye Hospital
    {
      id: 5,
      category: "eye",
      type: "image",
      src: "/Eye/eye hospita89.jpg",
      title: "K.P. Sanghvi Eye Institute Facility",
      facility: "Eye Hospital",
      caption: "Equipped with modern ophthalmic technology for precise diagnostic exams and surgery.",
    },
    {
      id: 6,
      category: "eye",
      type: "image",
      src: "/Eye/eye hospita65.jpg",
      title: "Ophthalmic Examination",
      facility: "Eye Hospital",
      caption: "Consultations and free vision screening conducted for all needy patients without discrimination.",
    },
    {
      id: 7,
      category: "eye",
      type: "image",
      src: "/Eye/eye hospita76.jpg",
      title: "Cataract & Surgery Unit",
      facility: "Eye Hospital",
      caption: "High-standard sterile operation theater for cataract surgeries restoring clear sight.",
    },
    {
      id: 8,
      category: "eye",
      type: "image",
      src: "/Eye/eye hospita56.jpg",
      title: "Patient Care & Recovery",
      facility: "Eye Hospital",
      caption: "Subsidized and charitable eye healthcare accessible to everyone.",
    },

    // Physiotherapy
    {
      id: 9,
      category: "physio",
      type: "image",
      src: "/Physio/physiotherapy46.jpg",
      title: "Physiotherapy & Rehabilitation",
      facility: "Physiotherapy Centre",
      caption: "Therapeutic exercises and manual therapy to restore mobility and alleviate pain.",
    },
    {
      id: 10,
      category: "physio",
      type: "image",
      src: "/Physio/physiotherapy53.jpg",
      title: "Modern Physical Therapy Modalities",
      facility: "Physiotherapy Centre",
      caption: "Advanced electrotherapy and neuromuscular stimulation equipment.",
    },
    {
      id: 11,
      category: "physio",
      type: "image",
      src: "/Physio/physiotherapy63.jpg",
      title: "Restoring Patient Independence",
      facility: "Physiotherapy Centre",
      caption: "Dedicated physical therapists assisting patients recovering from neurological and orthopedic injuries.",
    },

    // School
    {
      id: 12,
      category: "school",
      type: "image",
      src: "/School/school00.jpg",
      title: "Shri Ambika Niketan School Campus",
      facility: "Secondary School",
      caption: "Nurturing academic excellence, morals, and holistic development for students of all backgrounds.",
    },
    {
      id: 13,
      category: "school",
      type: "image",
      src: "/School/school02.jpg",
      title: "Active Learning & Classroom Seva",
      facility: "Secondary School",
      caption: "Interactive classes and value-based education accessible to underprivileged children.",
    },
    {
      id: 14,
      category: "school",
      type: "image",
      src: "/School/school04.jpg",
      title: "School Community & Assembly",
      facility: "Secondary School",
      caption: "Building unity, character, and discipline among tomorrow's leaders.",
    },

    // Nursing
    {
      id: 15,
      category: "nursing",
      type: "image",
      src: "/Nursing/nursing08.jpg",
      title: "School of Nursing Training",
      facility: "Nursing College",
      caption: "Empowering youth from diverse backgrounds with professional healthcare careers.",
    },
    {
      id: 16,
      category: "nursing",
      type: "image",
      src: "/Nursing/nursing21.jpg",
      title: "Clinical Nursing Demonstration",
      facility: "Nursing College",
      caption: "Hands-on medical training preparing compassionate frontline healthcare workers.",
    },

    // Gaushala
    {
      id: 17,
      category: "gaushala",
      type: "image",
      src: "/Gaushala/Gaushala new43.jpg",
      title: "Gaushala Shelter & Protection",
      facility: "Gaushala",
      caption: "Providing hygienic shelter, balanced nutrition, and veterinary treatment for 140+ Gir cows.",
    },
  ];

  const videos = [
    {
      id: "v1",
      title: "Shri Ambika Niketan Trust - Humanitarian & Social Seva",
      youtubeId: "ljM08Ljrhhs",
      facility: "Community Outreach",
      caption: "An overview of Shri Ambika Niketan Trust's enduring dedication to community welfare, healthcare, and education.",
    },
  ];

  const tabs = [
    { id: "all", label: t("charitableGallery.tabAll") || "All Activities" },
    { id: "oldage", label: t("charitableGallery.tabOldAge") || "Old Age Home" },
    { id: "eye", label: t("charitableGallery.tabEye") || "Eye Hospital" },
    { id: "physio", label: t("charitableGallery.tabPhysio") || "Physiotherapy" },
    { id: "school", label: t("charitableGallery.tabSchool") || "School" },
    { id: "nursing", label: t("charitableGallery.tabNursing") || "Nursing College" },
    { id: "gaushala", label: t("charitableGallery.tabGaushala") || "Gaushala" },
    { id: "videos", label: t("charitableGallery.tabVideos") || "Service Videos" },
  ];

  const filteredMedia = activeTab === "all"
    ? mediaItems
    : mediaItems.filter((m) => m.category === activeTab);

  const openModal = (item, index) => {
    setSelectedMedia(item);
    setSelectedIndex(index);
  };

  const closeModal = () => {
    setSelectedMedia(null);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    const nextIdx = (selectedIndex + 1) % filteredMedia.length;
    setSelectedIndex(nextIdx);
    setSelectedMedia(filteredMedia[nextIdx]);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    const prevIdx = (selectedIndex - 1 + filteredMedia.length) % filteredMedia.length;
    setSelectedIndex(prevIdx);
    setSelectedMedia(filteredMedia[prevIdx]);
  };

  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8D2032]/10 text-[#8D2032] text-xs font-bold uppercase tracking-wider mb-3">
            <Image size={14} />
            {t("charitableGallery.badge") || "COMMUNITY SERVICE SHOWCASE"}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#8D2032] tracking-tight mb-4">
            {t("charitableGallery.title") || "Photos & Videos of Charitable Activities"}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
            {t("charitableGallery.subtitle") ||
              "Explore glimpses of our compassionate seva in action across healthcare, senior citizen care, inclusive education, animal welfare, and community nourishment."}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#8D2032] text-white shadow-md scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Media Grid: Photos */}
        {activeTab !== "videos" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredMedia.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => openModal(item, idx)}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer flex flex-col"
              >
                <div className="relative h-56 sm:h-60 overflow-hidden bg-gray-100">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white/90 text-[#8D2032] rounded-full p-3 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Eye size={20} />
                    </span>
                  </div>
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                    {item.facility}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#8D2032] transition-colors mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Video Showcase Section */}
        {(activeTab === "videos" || activeTab === "all") && (
          <div className={`${activeTab === "all" ? "mt-16 pt-12 border-t border-gray-100" : ""}`}>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <div className="inline-flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider mb-2">
                <Video size={16} />
                Video Documentation
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#8D2032]">
                {t("charitableGallery.videoHeading") || "Charitable & Humanitarian Work in Action"}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-2">
                {t("charitableGallery.videoSub") ||
                  "Watch how Shri Ambika Niketan Trust serves the community with dignity, care, and compassion."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {videos.map((vid) => (
                <div
                  key={vid.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex flex-col"
                >
                  <div className="relative w-full pb-[56.25%] bg-black">
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src={`https://www.youtube.com/embed/${vid.youtubeId}`}
                      title={vid.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-bold text-[#8D2032] bg-[#8D2032]/10 px-2.5 py-0.5 rounded-full">
                      {vid.facility}
                    </span>
                    <h4 className="text-base font-bold text-gray-900 mt-2 mb-1">
                      {vid.title}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {vid.caption}
                    </p>
                  </div>
                </div>
              ))}

              {/* YouTube Channel link card */}
              <div className="bg-gradient-to-br from-[#8D2032] to-[#691825] text-white rounded-3xl p-8 flex flex-col justify-between shadow-lg">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                    <Video size={24} className="text-yellow-300" />
                  </div>
                  <h4 className="text-xl font-bold mb-3">
                    Watch More on Our Official YouTube Channel
                  </h4>
                  <p className="text-white/85 text-xs sm:text-sm leading-relaxed mb-6">
                    Subscribe and view regular broadcasts, medical camp summaries, and humanitarian welfare updates directly on our YouTube channel.
                  </p>
                </div>
                <a
                  href="https://www.youtube.com/@ambikaniketansurat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-2xl transition shadow-md text-xs sm:text-sm"
                >
                  Visit Official Channel (@ambikaniketansurat)
                </a>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Lightbox / Modal */}
      {selectedMedia && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-white/20"
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-full transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {/* Left / Right Nav */}
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-black/60 hover:bg-black/90 text-white p-3 rounded-full transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-black/60 hover:bg-black/90 text-white p-3 rounded-full transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image display */}
            <div className="max-h-[70vh] flex items-center justify-center bg-black/40">
              <img
                src={selectedMedia.src}
                alt={selectedMedia.title}
                className="max-h-[70vh] w-auto max-w-full object-contain mx-auto"
              />
            </div>

            {/* Caption & Details */}
            <div className="p-6 bg-stone-900 text-white border-t border-white/10">
              <div className="flex items-center justify-between gap-4 mb-1">
                <span className="text-xs font-bold text-yellow-300 uppercase tracking-wider">
                  {selectedMedia.facility}
                </span>
                <span className="text-xs text-stone-400">
                  {selectedIndex + 1} of {filteredMedia.length}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {selectedMedia.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {selectedMedia.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CharitableMediaGallery;
