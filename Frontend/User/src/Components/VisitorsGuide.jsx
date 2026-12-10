import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus, Minus } from "lucide-react";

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
          <p className="mt-4 text-base text-muted border-t border-rule pt-3">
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
            <a href="https://www.google.com/maps?cid=11856937485652541577&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAEYASAB&hl=en&gl=IN&source=embed" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-11 font-bold text-ink underline underline-offset-4 decoration-1 hover:text-accent">{t("visitorsGuide.mapLink")}</a>
          </div>
        </div>
      )
    },
    {
      id: "accommodation",
      title: t("visitorsGuide.accommodation"),
      content: (
        <div className="space-y-3">
          <p className="font-normal">{t("visitorsGuide.accDetails")}</p>
          <div className="border-l-4 border-accent pl-4 tabular-nums">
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
          <div className="font-bold text-ink space-y-1">
            <p>{t("visitorsGuide.poonam")}</p>
            <p>{t("visitorsGuide.saalgiri")}</p>
          </div>
          <p className="mt-4">{t("visitorsGuide.invite")}</p>
          <div className="mt-6 border-t border-rule pt-4 text-base">
            <p>{t("visitorsGuide.sponsor")}</p>
            <p className="font-bold text-ink mt-1 tabular-nums">+91 261 2000900</p>
            <p>admin@santsurat.org</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className=" grid gap-10 lg:grid-cols-12">
          <h2 className="lg:col-span-4 text-3xl md:text-4xl font-extrabold text-ink">
            {t("visitorsGuide.title")}
          </h2>

          {/* Ruled rows; one open at a time */}
          <div className="lg:col-span-8 border-t border-rule">
            {sections.map((section) => {
              const open = openSection === section.id;
              return (
                <div key={section.id} className="border-b border-rule">
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => toggleSection(section.id)}
                      aria-expanded={open}
                      aria-controls={`vg-${section.id}`}
                      className="w-full flex items-center justify-between gap-6 py-6 text-left text-2xl md:text-3xl font-extrabold text-ink hover:text-accent"
                    >
                      <span className="inline-block lowercase first-letter:uppercase">{section.title}</span>
                      {open ? <Minus size={24} aria-hidden="true" className="flex-shrink-0" /> : <Plus size={24} aria-hidden="true" className="flex-shrink-0" />}
                    </button>
                  </h3>
                  {open && (
                    <div id={`vg-${section.id}`} className="pb-8 text-lg text-ink-2 leading-relaxed max-w-[62ch] font-body">
                      {section.content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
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
//       className="relative bg-ink py-12 text-white"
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
//             <div className="bg-accent-soft shadow-lg rounded-md overflow-hidden w-full md:w-[90%]">
//               <h3 className="text-center text-lg md:text-xl font-semibold text-ink py-3">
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
