// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import api from "../api";
// import { useLoader } from "../context/LoaderContext";

// const VideoCarousel = () => {
//   const [video, setVideo] = useState(null);
//   const { showLoader, hideLoader } = useLoader();

//   const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

//   useEffect(() => {
//     const fetchVideos = async () => {
//       showLoader();
//       try {
//         const res = await api.get("/homevideo/getvideo");
//         if (
//           res.data &&
//           res.data.success &&
//           Array.isArray(res.data.data) &&
//           res.data.data.length > 0
//         ) {
//           setVideo(res.data.data[0]); // ✅ first / featured video
//         }
//       } catch (err) {
//         console.error("Error fetching hero video:", err);
//       }finally {
//         hideLoader(); // hide loader after completion
//       }
//     };
//     fetchVideos();
//   }, []);

//   return (
//     <section className="relative w-full overflow-hidden min-h-[250px] sm:min-h-[300px] md:min-h-screen flex items-center">
//       {/* ✅ Background Video or Fallback Image */}
//       {video ? (
//         <video
//           autoPlay
//           muted
//           loop
//           playsInline
//           controls
//           className="
//             absolute inset-0 w-full h-[250px] sm:h-[300px] md:h-screen
//             object-contain md:object-cover
//           "
//         >
//           <source
//             src={`${API_BASE_URL}/api/homevideo/stream/${video.videoUrl
//               .split("/")
//               .pop()}`}
//             type="video/mp4"
//           />
//           Your browser does not support the video tag.
//         </video>
//       ) : (
//         <div
//           className="absolute inset-0 bg-cover bg-center"
//           style={{ backgroundImage: `url('/bghome.png')` }}
//         />
//       )}

//       {/* ✅ Overlay */}
//       <div className="absolute inset-0 bg-black/40"></div>

//       {/* ✅ Content on top */}
//       <div className="relative z-10 container mx-auto px-6 py-6 md:py-10 flex flex-col md:flex-row items-center md:items-start md:justify-between">
//         <div className="md:w-1/2 w-full text-white md:text-right text-center md:ml-auto">
//           <img
//             src="/sau nu karo kalyan.png"
//             alt="સૌનું કરો કલ્યાણ"
//             className="mx-auto md:ml-auto md:mr-0 w-[160px] sm:w-[200px] md:w-[260px]"
//           />
//           <p className="mt-1 text-sm" style={{ color: "#8D2032" }}>
//             Bharti Maiya
//           </p>

//           {/* ✅ Updated meaningful short text */}
//           <p className="mt-3 text-xs sm:text-sm md:text-base leading-relaxed">
//             Shri Ambika Niketan is a sacred space on the banks of the Tapti River,
//             where devotion and service come together to guide lives.
//           </p>
//           <p className="mt-2 text-xs sm:text-sm md:text-base leading-relaxed">
//             Founded by Pujya Bharatimayya in 1969, it has grown into a center of faith
//             and compassion for generations of devotees.
//           </p>
//           <p className="mt-2 text-xs sm:text-sm md:text-base leading-relaxed">
//             Here, prayers turn into action — from worship to community welfare,
//             carrying forward Maa Ambika’s blessings.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default VideoCarousel;
import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Info, Heart, Calendar, Map } from "lucide-react";

const VideoCarousel = ({ scrollToEvents, scrollToVisitorsGuide }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const buttons = [
    {
      label: t("videoCarousel.aboutUs") || "About Us",
      path: "/about",
      icon: <Info size={22} />
    },
    {
      label: t("videoCarousel.donate") || "Donate",
      path: "/donation",
      icon: <Heart size={22} />
    },
    {
      label: t("videoCarousel.events") || "Events",
      path: "/events",
      isScroll: true,
      scrollAction: scrollToEvents,
      icon: <Calendar size={22} />
    },
    {
      label: t("videoCarousel.visitorsGuide") || "Visitor's Guide",
      path: "/visitors-guide",
      isScroll: true,
      scrollAction: scrollToVisitorsGuide,
      icon: <Map size={22} />
    },
  ];

  return (
    <section className="w-full">
      {/* ✅ HERO IMAGE SECTION */}
      <div
        className="
          relative w-full overflow-hidden
          h-[260px] sm:h-[320px] md:h-[520px]
          lg:h-screen
        "
      >
        <img
          src="/Mandir/mandir26.jpg"
          alt="Mandir"
          className="w-full h-full object-cover"
        />
      </div>

      {/* ✅ 4 BUTTONS SECTION (Below Image) */}
      <div className="w-full bg-white py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            {/* ✅ Button Grid - Left-Aligned 2x2 Tabs */}
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              {buttons.map((btn, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (btn.isScroll && btn.scrollAction) {
                      btn.scrollAction();
                    } else {
                      navigate(btn.path);
                    }
                  }}
                  className="
                    flex items-center justify-start gap-3 sm:gap-4
                    w-full h-[60px] sm:h-[70px]
                    bg-[#f97316] hover:bg-[#ea580c]
                    text-white px-5 sm:px-8
                    rounded-2xl sm:rounded-[24px]
                    text-xs sm:text-base md:text-lg
                    font-black uppercase tracking-tight
                    transition-all duration-300
                    shadow-[0_8px_20px_rgba(249,115,22,0.15)] hover:shadow-[0_15px_30px_rgba(249,115,22,0.25)]
                    border border-orange-400/20
                    active:scale-[0.97]
                    group
                  "
                >
                  <div className="shrink-0 p-1.5 sm:p-2 rounded-full bg-white/20 group-hover:bg-white/30 text-white transition-colors duration-300">
                    {React.cloneElement(btn.icon, { size: 18, className: "sm:w-[22px] sm:h-[22px]" })}
                  </div>
                  <span className="truncate">{btn.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoCarousel;
