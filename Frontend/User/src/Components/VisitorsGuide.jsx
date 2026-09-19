import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const VisitorsGuide = () => {
  const [openSection, setOpenSection] = useState("daily");
  const { t } = useTranslation();

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const sections = [
    {
      id: "daily",
      title: t("visitorsGuide.dailyActivity"),
      content: (
        <div className="space-y-2">
          <p>{t("visitorsGuide.morningAarti")}</p>
          <p>{t("visitorsGuide.eveningAarti")}</p>
          <p>{t("visitorsGuide.bhog")}</p>
          <p>{t("visitorsGuide.timings")}</p>
          <p className="mt-4 italic text-sm text-gray-600 border-t pt-2">
            {t("visitorsGuide.traditions")}
          </p>
        </div>
      )
    },
    {
      id: "reach",
      title: t("visitorsGuide.howToReach"),
      content: (
        <div className="space-y-2">
          <p>{t("visitorsGuide.railway")}</p>
          <p>{t("visitorsGuide.airport")}</p>
          <div className="mt-3">
            <a href="https://www.google.com/maps?cid=11856937485652541577&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAEYASAB&hl=en&gl=IN&source=embed" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">{t("visitorsGuide.mapLink")}</a>
          </div>
        </div>
      )
    },
    {
      id: "accommodation",
      title: t("visitorsGuide.accommodation"),
      content: (
        <div className="space-y-3 font-medium">
          <p className="font-normal">{t("visitorsGuide.accDetails")}</p>
          <div className="bg-[#f8f1e3]/50 p-4 rounded-xl border-l-4 border-[#8D2032]">
            <p>{t("visitorsGuide.phone")}</p>
            <p>{t("visitorsGuide.email")}</p>
          </div>
        </div>
      )
    },
    {
      id: "prasad",
      title: t("visitorsGuide.prasad"),
      content: (
        <div className="space-y-3">
          <p>{t("visitorsGuide.heldOn")}</p>
          <div className="font-bold text-[#8D2032] space-y-1">
            <p>{t("visitorsGuide.poonam")}</p>
            <p>{t("visitorsGuide.saalgiri")}</p>
          </div>
          <p className="mt-4">{t("visitorsGuide.invite")}</p>
          <div className="mt-6 p-4 bg-gray-50 rounded-xl border-t border-gray-100 italic text-sm">
            <p>{t("visitorsGuide.sponsor")}</p>
            <p className="font-bold text-[#8D2032] mt-1">+91 261 2000900</p>
            <p>admin@santsurat.org</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="relative bg-[#ffffff] py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#8D2032] text-center mb-10">
          {t("visitorsGuide.title")}
        </h2>

        {/* Accordion Sections */}
        <div className="space-y-4 mb-8">
          {sections.map((section) => (
            <div
              key={section.id}
              className="bg-[#f5e6d3] rounded-2xl shadow-md overflow-hidden transition-all duration-300"
            >
              {/* Accordion Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-[#f0dcc4] transition-colors duration-200"
              >
                <h3 className="text-base md:text-lg font-bold text-[#8D2032] uppercase tracking-wide">
                  {section.title}
                </h3>
                <svg
                  className={`w-6 h-6 text-[#8D2032] transform transition-transform duration-300 ${openSection === section.id ? "rotate-180" : ""
                    }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Accordion Content */}
              <div
                className={`overflow-hidden transition-all duration-300 ${openSection === section.id ? "max-h-96" : "max-h-0"
                  }`}
              >
                <div className="px-6 py-4 bg-white">
                  <div className="text-sm md:text-base text-gray-700 leading-relaxed">
                    {section.content}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3D Interactive Google Map */}
        {/* <div className="w-full rounded-2xl overflow-hidden shadow-xl">
          <iframe
            title="Temple Location - 3D View"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.3847!2d72.7905581!3d21.1783195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04ddcaef031f9%3A0xa48c4dd28c554089!2sShri%20Ambika%20Niketan%20Mandir!5e0!3m2!1sen!2sin!4v1705920000000!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          ></iframe>
        </div> */}
      </div>
    </section>
  );
};

export default VisitorsGuide;

/* ==================== OLD CODE (COMMENTED OUT) ==================== */

// import React from "react";

// const VisitorsGuide = () => {
//   return (
//     <section
//       className="relative bg-[#8D2032] py-12 text-white"
//       style={{
//         backgroundImage: `url('/ganesh ji.png')`,
//         backgroundRepeat: "no-repeat",
//         backgroundPosition: "right center",
//         backgroundSize: "contain",
//       }}
//     >
//       <div className="container mx-auto px-6 md:px-12 max-w-7xl">
//         {/* Title */}
//         <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 underline underline-offset-4">
//           Visitors' Guide
//         </h2>

//         {/* Content Grid */}
//         <div className="grid md:grid-cols-2 gap-12">
//           {/* Left Side Text */}
//           <div className="space-y-6">
//             <div>
//               <h3 className="text-xl font-semibold text-yellow-400 mb-2">
//                 Daily Activities at Temple:
//               </h3>
//               <p className="text-sm md:text-base leading-relaxed">
//                 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
//                 eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
//                 ipsum suspendisse ultrices gravida. Risus commodo viverra
//                 maecenas accumsan lacus vel facilisis.
//               </p>
//             </div>

//             <div>
//               <h3 className="text-xl font-semibold text-yellow-400 mb-2">
//                 How to reach:
//               </h3>
//               <p className="text-sm md:text-base leading-relaxed">
//                 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
//                 eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
//                 ipsum suspendisse ultrices gravida. Risus commodo viverra
//                 maecenas accumsan lacus vel facilisis.
//               </p>
//             </div>

//             <div>
//               <h3 className="text-xl font-semibold text-yellow-400 mb-2">
//                 Accommodation:
//               </h3>
//               <p className="text-sm md:text-base leading-relaxed">
//                 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
//                 eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
//                 ipsum suspendisse ultrices gravida. Risus commodo viverra
//                 maecenas accumsan lacus vel facilisis.
//               </p>
//             </div>

//             <div>
//               <h3 className="text-xl font-semibold text-yellow-400 mb-2">
//                 Prasad:
//               </h3>
//               <p className="text-sm md:text-base leading-relaxed">
//                 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
//                 eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
//                 ipsum suspendisse ultrices gravida. Risus commodo viverra
//                 maecenas accumsan lacus vel facilisis.
//               </p>
//             </div>

//             <div>
//               <h3 className="text-xl font-semibold text-yellow-400 mb-2">
//                 Things To Do:
//               </h3>
//               <p className="text-sm md:text-base leading-relaxed">
//                 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
//                 eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
//                 ipsum suspendisse ultrices gravida. Risus commodo viverra
//                 maecenas accumsan lacus vel facilisis.
//               </p>
//             </div>
//           </div>

//           {/* Right Side Map (centered vertically) */}
//           <div className="flex items-center justify-center">
//             <div className="bg-[#f5d49c] shadow-lg rounded-md overflow-hidden w-full md:w-[90%]">
//               <h3 className="text-center text-lg md:text-xl font-semibold text-[#8D2032] py-3">
//                 Temple Map
//               </h3>
//               <iframe
//                 title="Temple Location"
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.487518763924!2d72.80897231476394!3d21.160173985926834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f9fc02e5e5f%3A0x6f8a4a1d5e69d3dd!2sAmbika%20Niketan%20Temple!5e0!3m2!1sen!2sin!4v1634053632000!5m2!1sen!2sin"
//                 width="100%"
//                 height="350"
//                 style={{ border: 0 }}
//                 allowFullScreen=""
//                 loading="lazy"
//                 className="rounded-b-md"
//               ></iframe>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default VisitorsGuide;
