import React from "react";
import Timeline from "./Timeline";
import { useTranslation } from "react-i18next";

const Info = () => {
  const { t } = useTranslation();
  const chapters = [
    { img: "/bgtemple.png", alt: "The Ambamata Temple", title: t("info.templeTitle"), paras: [t("info.templeText1")] },
    { img: "/bhartimaiya.png", alt: "Bharti Maiya", title: t("info.bhartiTitle"), paras: [t("info.bhartiText1"), t("info.bhartiText2")] },
    { img: "/trustee2.jpg", alt: "The Trust Team", title: t("info.trustTitle"), paras: [t("info.trustText1"), t("info.trustText2"), t("info.trustText3"), t("info.trustText4")] },
  ];
  return (
    <section className="bg-paper-2 py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <h2 className=" text-3xl md:text-4xl font-extrabold text-ink">
          {t("info.aboutUs")}
        </h2>

        {/* Three chapters: the temple, its founder, the trust. Photograph and text alternate sides. */}
        {chapters.map((c, i) => (
          <article key={i} className="grid gap-8 lg:gap-16 lg:grid-cols-12 items-start py-12 md:py-16 border-b border-rule">
            <figure className={`lg:col-span-7 min-w-0 ${i % 2 ? "lg:order-2" : ""}`}>
              <img src={c.img} alt={c.alt} loading="lazy" className="w-full h-auto block" />
            </figure>
            <div className="lg:col-span-5 min-w-0">
              <h3 className="text-2xl md:text-3xl font-extrabold text-ink leading-tight">{c.title}</h3>
              <div className="mt-5 space-y-4 text-lg text-ink-2 leading-relaxed max-w-[60ch]">
                {c.paras.map((p, j) => <p key={j}>{p}</p>)}
              </div>
            </div>
          </article>
        ))}

        <p className="pt-12 md:pt-16 font-display text-3xl md:text-4xl font-extrabold leading-tight text-ink max-w-[32ch]">
          {t("info.trustCta")}
        </p>
      </div>
    </section>
  );
};

export default Info;

/* ==================== OLD CODE (COMMENTED OUT) ==================== */

// import React from "react";
// import Timeline from "./Timeline";

// const Info = () => {
//   return (
//     <section
//       className="relative bg-cover bg-center py-12"
//       style={{
//         backgroundImage: `url('/bgyellow.png')`, // yellow background
//         height: "100%",
//       }}
//     >
//       <div className="container mx-auto px-6 md:px-12 max-w-6xl relative">
//         {/* Top Section */}
//         <div className="grid md:grid-cols-2 gap-8 items-center relative z-10">
//           {/* Left Image */}
//           <div className="flex justify-center">
//             <img
//               src="/temple.png"
//               alt="Shri Ambika Niketan Temple"
//               className="rounded-lg shadow-lg w-full md:w-[90%] object-cover"
//             />
//           </div>

//           {/* Right Text */}
//           <div>
//             <h2 className="text-2xl md:text-3xl font-bold text-ink mb-4">
//               Welcome to Shri Ambika Niketan Trust
//             </h2>
//             <p className="text-sm md:text-base text-gray-800 leading-relaxed mb-4">
//               Shri Ambika Niketan is not just a temple—it is a living embodiment of faith,
//               service, and devotion that has deeply woven itself into the cultural and
//               spiritual fabric of Surat. Nestled on the serene banks of the holy Tapti River,
//               the temple is dedicated to Maa Ambika, the divine mother goddess who symbolizes
//               strength, compassion, and protection.
//             </p>
//             <p className="text-sm md:text-base text-gray-800 leading-relaxed mb-4">
//               For devotees across generations, this sacred space has been a source of peace,
//               guidance, and unshakable hope. Here, prayers are not only offered but also
//               fulfilled through service; rituals are performed not just as traditions, but as
//               acts of love that uplift countless lives.
//             </p>
//             <p className="text-sm md:text-base text-gray-800 leading-relaxed">
//               Today, the Ambika Niketan Trust carries forward this sacred legacy with
//               unwavering commitment—supporting education, healthcare, cultural preservation,
//               and social welfare. Every act of seva reflects the blessings of Maa Ambika.
//             </p>
//           </div>
//         </div>

//         {/* Bottom Section */}
//         <div className="grid md:grid-cols-2 gap-8 items-center mt-12 relative z-10">
//           {/* Left Text */}
//           <div>
//             <h2 className="text-xl md:text-2xl font-bold text-center text-ink mb-4">
//               How It All Started
//             </h2>
//             <p className="text-sm md:text-base text-gray-800 leading-relaxed mb-4">
//               The story of Shri Ambika Niketan began in 1969, when Pujya Bharatimayya, a devout
//               spiritual seeker, received a divine vision of Maa Ambika. Guided by this vision,
//               she laid the foundation of what would become a sanctuary of faith and compassion
//               for millions.
//             </p>
//             <p className="text-sm md:text-base text-gray-800 leading-relaxed mb-4">
//               Every brick of the temple reflects her devotion and dream of a place where
//               humanity could connect with divinity in its purest form. Over time, this dream
//               blossomed into a movement of selfless service and community welfare.
//             </p>
//             <p className="text-sm md:text-base text-gray-800 leading-relaxed">
//               From the temple's foundation to the establishment of schools, old-age homes,
//               hospitals, and social welfare programs, Shri Ambika Niketan continues to inspire
//               service and devotion across generations.
//             </p>
//           </div>

//           {/* Right Journey/Timeline Image */}
//           <div className="flex justify-center">
//             <Timeline />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Info;
