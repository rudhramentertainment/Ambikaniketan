import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Eye, Video, X, ChevronLeft, ChevronRight } from "lucide-react";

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

  // Keyboard support for the lightbox.
  useEffect(() => {
    if (!selectedMedia) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") nextImage(e);
      if (e.key === "ArrowLeft") prevImage(e);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section id="gallery-media" className="section bg-white">
      <div className="container-site">
        {/* Filter tabs: one scrollable row on phones */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`h-10 shrink-0 rounded-full px-4 text-sm font-bold whitespace-nowrap transition-colors ${activeTab === tab.id ? "bg-ink text-white" : "bg-canvas text-body hover:bg-line"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab !== "videos" && (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMedia.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openModal(item, idx)}
                className="card card-hover group flex flex-col overflow-hidden text-left"
              >
                <span className="relative block aspect-[4/3] w-full overflow-hidden bg-line">
                  <img src={item.src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-1 text-[0.6875rem] font-bold text-ink">{item.facility}</span>
                  <span className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">
                    <Eye size={16} />
                  </span>
                </span>
                <span className="block p-4">
                  <span className="block text-base font-bold text-ink">{item.title}</span>
                  <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted">{item.caption}</span>
                </span>
              </button>
            ))}
          </div>
        )}

        {(activeTab === "videos" || activeTab === "all") && (
          <div className={activeTab === "all" ? "mt-16 border-t border-line pt-14" : "mt-10"}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow mb-3 justify-center">
                <Video size={16} aria-hidden="true" /> {t("charitableGallery.tabVideos")}
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t("charitableGallery.videoHeading")}</h2>
              <p className="mt-2 text-muted">{t("charitableGallery.videoSub")}</p>
            </div>
            <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-2">
              {videos.map((vid) => (
                <article key={vid.id} className="card overflow-hidden">
                  <iframe
                    className="aspect-video w-full bg-ink"
                    src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}`}
                    title={vid.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <div className="p-5">
                    <span className="chip">{vid.facility}</span>
                    <h3 className="mt-2 text-base font-bold">{vid.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{vid.caption}</p>
                  </div>
                </article>
              ))}
              <div className="flex flex-col justify-between rounded-[20px] bg-ink p-8 text-white">
                <div>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-leaf">
                    <Video size={24} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-extrabold !text-white">Watch More on Our Official YouTube Channel</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    Subscribe and view regular broadcasts, medical camp summaries, and humanitarian welfare updates directly on our YouTube channel.
                  </p>
                </div>
                <a href="https://www.youtube.com/@ambikaniketansurat" target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">
                  @ambikaniketansurat
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedMedia && (
        <div onClick={closeModal} className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedMedia.title}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-[24px] bg-ink-2 ring-1 ring-white/10"
          >
            <button type="button" onClick={closeModal} autoFocus aria-label="Close" className="absolute top-3 right-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-white text-ink">
              <X size={20} />
            </button>
            <div className="relative flex max-h-[70vh] items-center justify-center bg-black">
              <img src={selectedMedia.src} alt={selectedMedia.title} className="mx-auto max-h-[70vh] w-auto max-w-full object-contain" />
              <button type="button" onClick={prevImage} aria-label="Previous image" className="absolute top-1/2 left-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink">
                <ChevronLeft size={22} />
              </button>
              <button type="button" onClick={nextImage} aria-label="Next image" className="absolute top-1/2 right-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink">
                <ChevronRight size={22} />
              </button>
            </div>
            <div className="p-6 text-white">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold tracking-wider text-brand uppercase">{selectedMedia.facility}</span>
                <span className="text-xs text-white/50">
                  {selectedIndex + 1} / {filteredMedia.length}
                </span>
              </div>
              <h3 className="mt-1 text-lg font-bold !text-white">{selectedMedia.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/70">{selectedMedia.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CharitableMediaGallery;
