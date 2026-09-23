import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../api";
import toast from "react-hot-toast";
import { useLoader } from "../context/LoaderContext";
import { useTranslation } from "react-i18next";
import { TRUST_INFO } from "../config/trustInfo";

const Contact = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const isContactPage = location.pathname === "/contact";
  const { showLoader, hideLoader } = useLoader();

  const [fromLocation, setFromLocation] = useState("Surat Railway Station, Surat, Gujarat");
  const [customLocation, setCustomLocation] = useState("");
  const [isCustom, setIsCustom] = useState(false);

  const presets = [
    { label: "Surat Railway Station", value: "Surat Railway Station, Surat, Gujarat" },
    { label: "Adajan", value: "Adajan, Surat, Gujarat" },
    { label: "Vesu", value: "Vesu, Surat, Gujarat" },
    { label: "Varachha", value: "Varachha, Surat, Gujarat" },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState(null);

  const handleLocationChange = (e) => {
    const val = e.target.value;
    if (val === "custom") {
      setIsCustom(true);
    } else {
      setIsCustom(false);
      setFromLocation(val);
    }
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (customLocation.trim()) {
      setFromLocation(customLocation);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    showLoader();
    try {

      const res = await api.post("/message/addMessage", formData);
      if (res.data.success) {
        toast.success(res.data.message || "Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        toast.error(res.data.message || "Failed to send message");
      }
    } catch (error) {
      console.error("Error:", error);
      if (error.response?.data) {
        const { message, errors } = error.response.data;
        if (errors?.length > 0) toast.error(errors[0]);
        else toast.error(message || "Server error. Try again later.");
      } else {
        toast.error("Server error. Try again later.");
      }
    } finally {
      hideLoader();
    }
  };

  return (
    <section className="relative bg-white py-16 md:py-24 overflow-hidden">

      {/* Subtle dot-pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #8D2032 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      <div className="container mx-auto px-4 md:px-10 max-w-7xl relative z-10">

        {/* ── Section Heading ─────────────────────────────────────── */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#8D2032] mb-4">
            {t("contactPage.title")}
          </h2>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
            {t("contactPage.desc")}
          </p>
        </div>

        {/* ── Contact Info Cards (contact page only) ──────────────── */}
        {isContactPage && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
            {/* Legal Identification Card */}
            <div className="contact-info-card group bg-gradient-to-br from-amber-50/50 to-rose-50/30 rounded-3xl border border-amber-200/60 shadow-md p-6 flex items-start gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex-shrink-0 w-11 h-11 rounded-2xl bg-[#8D2032]/10 flex items-center justify-center group-hover:bg-[#8D2032] transition-colors duration-300">
                <svg className="w-5 h-5 text-[#8D2032] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{t("contactPage.trustRegAndPan") || "Trust Reg & PAN"}</p>
                <p className="text-sm text-gray-900 font-bold font-mono">{TRUST_INFO.regNumber}</p>
                <p className="text-xs text-gray-700 font-semibold font-mono mt-0.5">{t("header.panNumber") || "PAN:"} {TRUST_INFO.panNumber}</p>
                <p className="text-xs text-gray-700 font-semibold font-mono mt-0.5">{t("header.charityId") || "Charity ID:"} {TRUST_INFO.charityId}</p>
                <p className="text-[11px] text-gray-500 mt-1">{t("contactPage.bombayTrustsAct") || "Bombay Public Trusts Act, 1950"}</p>
              </div>
            </div>

            {/* Address */}
            <div className="contact-info-card group bg-white rounded-3xl border border-gray-100 shadow-md p-6 flex items-start gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex-shrink-0 w-11 h-11 rounded-2xl bg-[#8D2032]/10 flex items-center justify-center group-hover:bg-[#8D2032] transition-colors duration-300">
                <svg className="w-5 h-5 text-[#8D2032] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{t("contactPage.trustName") || "Address"}</p>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line">{t("contactPage.address")}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="contact-info-card group bg-white rounded-3xl border border-gray-100 shadow-md p-6 flex items-start gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex-shrink-0 w-11 h-11 rounded-2xl bg-[#8D2032]/10 flex items-center justify-center group-hover:bg-[#8D2032] transition-colors duration-300">
                <svg className="w-5 h-5 text-[#8D2032] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{t("contactPage.phoneLabel") || "Phone"}</p>
                <a href={`tel:${TRUST_INFO.phonePrimary}`} className="block text-sm text-gray-700 hover:text-[#8D2032] transition-colors font-medium">{TRUST_INFO.phonePrimary}</a>
                <a href={`tel:${TRUST_INFO.phoneSecondary}`} className="block text-sm text-gray-700 hover:text-[#8D2032] transition-colors font-medium">{TRUST_INFO.phoneSecondary}</a>
              </div>
            </div>

            {/* Email */}
            <div className="contact-info-card group bg-white rounded-3xl border border-gray-100 shadow-md p-6 flex items-start gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex-shrink-0 w-11 h-11 rounded-2xl bg-[#8D2032]/10 flex items-center justify-center group-hover:bg-[#8D2032] transition-colors duration-300">
                <svg className="w-5 h-5 text-[#8D2032] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{t("contactPage.emailLabelContact") || "Official Email"}</p>
                <a href={`mailto:${TRUST_INFO.officialEmail}`} className="text-xs sm:text-sm text-gray-700 hover:text-[#8D2032] transition-colors font-medium break-all">{TRUST_INFO.officialEmail}</a>
              </div>
            </div>
          </div>
        )}

        {/* ── Two-Column: Form + Map ──────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-stretch">

          {/* LEFT: Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-7 md:p-9 relative overflow-hidden">
            {/* Decorative corner gradient */}
            <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-[#8D2032]/8 to-transparent rounded-bl-[80px] pointer-events-none" />

            <div className="mb-7 pb-5 border-b border-gray-100">
              <h3 className="text-xl font-bold text-[#8D2032] mb-1">{t("contactPage.title") || "Send a Message"}</h3>
              <p className="text-xs text-gray-500">We'll get back to you as soon as possible</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">
                  {t("contactPage.nameLabel")}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-700 text-sm focus:outline-none focus:border-[#8D2032] focus:ring-1 focus:ring-[#8D2032]/30 transition-all"
                  placeholder={t("contactPage.namePlaceholder")}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">
                  {t("contactPage.emailLabel")}
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-700 text-sm focus:outline-none focus:border-[#8D2032] focus:ring-1 focus:ring-[#8D2032]/30 transition-all"
                  placeholder={t("contactPage.emailPlaceholder")}
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">
                  {t("contactPage.subjectLabel")}
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-700 text-sm focus:outline-none focus:border-[#8D2032] focus:ring-1 focus:ring-[#8D2032]/30 transition-all"
                  placeholder={t("contactPage.subjectPlaceholder")}
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">
                  {t("contactPage.messageLabel")}
                </label>
                <textarea
                  required
                  rows="5"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-700 text-sm focus:outline-none focus:border-[#8D2032] focus:ring-1 focus:ring-[#8D2032]/30 transition-all resize-none"
                  placeholder={t("contactPage.messagePlaceholder")}
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="contact-submit-btn w-full bg-[#8D2032] text-white font-bold text-base py-4 rounded-xl hover:bg-[#7a1b2a] transition-all duration-300 uppercase tracking-wider shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
              >
                <span>{t("contactPage.submitBtn")}</span>
                <svg className="w-5 h-5 translate-x-0 group-hover:translate-x-1 transition-transform duration-150" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>

              {status && (
                <p className="text-sm text-center text-gray-600 py-2 bg-gray-50 rounded-xl">{status}</p>
              )}
            </form>
          </div>

          {/* RIGHT: Dynamic Route Map */}
          <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col min-h-[420px] lg:min-h-0">

            {/* Route controls at top */}
            <div className="bg-[#8D2032] px-5 py-3 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                {/* From Label */}
                <div className="flex items-center gap-2 text-white/80 min-w-0">
                  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="4" />
                  </svg>
                  <span className="text-xs font-bold uppercase tracking-wider">{t("contactPage.startFrom") || "Start From:"}</span>
                </div>

                {/* Preset Dropdown */}
                <select
                  onChange={handleLocationChange}
                  className="bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/20 focus:outline-none focus:bg-white/20 transition-all cursor-pointer"
                >
                  {presets.map((p, idx) => (
                    <option key={idx} value={p.value} className="text-gray-900">{p.label}</option>
                  ))}
                  <option value="custom" className="text-gray-900">{t("contactPage.customLocation") || "Custom Location..."}</option>
                </select>

                {/* Arrow */}
                <svg className="w-4 h-4 text-white/40 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>

                {/* To Label */}
                <div className="flex items-center gap-2 text-white min-w-0">
                  <svg className="w-4 h-4 flex-shrink-0 text-white/80" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs font-bold truncate">Shri Ambika Niketan Mandir</span>
                </div>
              </div>

              {/* Custom Input Field (visible when Custom is selected) */}
              {isCustom && (
                <form onSubmit={handleCustomSubmit} className="flex items-center gap-2 animate-fadeIn">
                  <input
                    type="text"
                    value={customLocation}
                    onChange={(e) => setCustomLocation(e.target.value)}
                    placeholder={t("contactPage.enterStartLocation") || "Enter starting location..."}
                    className="flex-1 bg-white text-gray-900 text-xs px-3 py-1.5 rounded-lg border-none focus:ring-2 focus:ring-white/40 outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-white/20 hover:bg-white/30 text-white text-[10px] uppercase font-bold px-3 py-1.5 rounded-lg transition-all"
                  >
                    {t("contactPage.setRoute") || "Set Route"}
                  </button>
                </form>
              )}
            </div>

            {/* Map iframe — dynamic directions route */}
            <div className="relative flex-1">
              <iframe
                key={fromLocation}
                title={`Route from ${fromLocation} to Shri Ambika Niketan Mandir`}
                src={`https://maps.google.com/maps?saddr=${encodeURIComponent(fromLocation)}&daddr=Shri+Ambika+Niketan+Mandir,+Parle+Point,+Athwalines,+Surat,+Gujarat&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>

            {/* Bottom strip */}
            <div className="relative z-10 bg-white border-t border-gray-100 p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                {/* Animated ping dot */}
                <div className="relative flex-shrink-0">
                  <span className="absolute inline-flex h-4 w-4 rounded-full bg-[#8D2032] opacity-50 animate-ping-slow"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-[#8D2032]"></span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#8D2032] leading-tight truncate">To: Shri Ambika Niketan Mandir</p>
                  <p className="text-xs text-gray-500 truncate whitespace-nowrap">From: {fromLocation.split(',')[0]}</p>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/dir/${encodeURIComponent(fromLocation)}/Shri+Ambika+Niketan+Mandir,+Parle+Point,+Athwalines,+Surat,+Gujarat`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 bg-[#8D2032] text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-[#7a1b2a] transition-all hover:scale-105 uppercase tracking-wide shadow-sm"
              >
                Open in Maps
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Animations */}
      <style>{`
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.6; }
          70%, 100% { transform: scale(2.2); opacity: 0; }
        }
        .animate-ping-slow {
          animation: ping-slow 2s ease-out infinite;
        }
        .contact-info-card {
          animation: fadeInUp 0.5s ease both;
        }
        .contact-info-card:nth-child(1) { animation-delay: 0ms; }
        .contact-info-card:nth-child(2) { animation-delay: 100ms; }
        .contact-info-card:nth-child(3) { animation-delay: 200ms; }
        .contact-submit-btn:active { transform: scale(0.98); }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Contact;

/* ==================== OLD CODE (COMMENTED OUT) ==================== */

// import React, { useState } from "react";
// import { useLocation } from "react-router-dom";
// import api from "../api";
// import toast from "react-hot-toast";
// import { useLoader } from "../context/LoaderContext";

// const Contact = () => {
//   const location = useLocation();
//   const isContactPage = location.pathname === "/contact";
//   const { showLoader, hideLoader } = useLoader();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     subject: "",
//     message: "",
//   });

//   const [status, setStatus] = useState(null);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     showLoader();
//     try {

//       const res = await api.post("/message/addMessage", formData);
//       if (res.data.success) {
//         toast.success(res.data.message || "Message sent successfully!");
//         setFormData({ name: "", email: "", subject: "", message: "" });
//       } else {
//         toast.error(res.data.message || "Failed to send message");
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       if (error.response?.data) {
//         const { message, errors } = error.response.data;
//         if (errors?.length > 0) toast.error(errors[0]);
//         else toast.error(message || "Server error. Try again later.");
//       } else {
//         toast.error("Server error. Try again later.");
//       }
//     } finally {
//       hideLoader(); // ✅ Always stop loader at the end
//     }
//   };

//   return (
//     <section
//       className="relative py-12"
//       style={{
//         backgroundColor: "white",
//         backgroundImage: `url('/pattern.png')`,
//         backgroundRepeat: "no-repeat",
//         backgroundPosition: "right center",
//         backgroundSize: "contain",
//       }}
//     >
//       <div className="container bg-white mx-auto px-6 md:px-12 max-w-6xl space-y-8">
//         {/* Title */}
//         <h2 className="text-2xl md:text-3xl font-bold text-center text-[#8D2032]">
//           Get In Touch
//         </h2>

//         {/* ✅ Show Contact Details Only if /contact */}
//         {isContactPage && (
//           <div className="bg-[#ffffff] border border-[#8D2032] rounded-lg shadow-md p-6 md:p-10 max-w-2xl mx-auto text-center space-y-4">
//             <h3 className="text-xl md:text-2xl font-semibold text-[#8D2032]">
//               Shri Ambika Niketan Trust
//             </h3>
//             <p className="text-gray-700 text-base md:text-lg leading-relaxed">
//               Parle Point, Athwalines, <br />
//               Dumas Road, Surat-395007, Gujarat, India.
//             </p>
//             <p className="text-gray-700 text-base md:text-lg leading-relaxed">
//               <span className="font-semibold">Phone:</span>{" "}
//               <a href="tel:+912612226600" className="hover:text-[#8D2032]">
//                 +91 261 2226600
//               </a>{" "}
//               /{" "}
//               <a href="tel:+916356211188" className="hover:text-[#8D2032]">
//                 6356211188
//               </a>
//             </p>
//             <p className="text-gray-700 text-base md:text-lg">
//               <span className="font-semibold">Email:</span>{" "}
//               <a
//                 href="mailto:ambikaniketantrust@gmail.com"
//                 className="hover:text-[#8D2032]"
//               >
//                 ambikaniketantrust@gmail.com
//               </a>
//             </p>
//           </div>
//         )}

//         {/* ✅ Always Show Form + Map */}
//         <div className="grid md:grid-cols-2 gap-8">
//           {/* Left Form */}
//           <form
//             onSubmit={handleSubmit}
//             className="bg-[#fdf3e3] p-6 rounded-md border border-[#8D2032] shadow-sm space-y-4"
//           >
//             <input
//               type="text"
//               placeholder="Name"
//               value={formData.name}
//               onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//               className="w-full border border-[#8D2032] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#8D2032]"
//             />
//             <input
//               type="email"
//               placeholder="Email"
//               value={formData.email}
//               onChange={(e) =>
//                 setFormData({ ...formData, email: e.target.value })
//               }
//               className="w-full border border-[#8D2032] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#8D2032]"
//             />
//             <input
//               type="text"
//               placeholder="Subject"
//               value={formData.subject}
//               onChange={(e) =>
//                 setFormData({ ...formData, subject: e.target.value })
//               }
//               className="w-full border border-[#8D2032] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#8D2032]"
//             />
//             <textarea
//               placeholder="Message"
//               rows="4"
//               value={formData.message}
//               onChange={(e) =>
//                 setFormData({ ...formData, message: e.target.value })
//               }
//               className="w-full border border-[#8D2032] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#8D2032]"
//             ></textarea>
//             <button
//               type="submit"
//               className="bg-[#8D2032] text-white px-6 py-2 rounded hover:bg-[#a12c42] transition"
//             >
//               Submit
//             </button>
//             {status && (
//               <p className="text-sm mt-2 text-center text-gray-700">{status}</p>
//             )}
//           </form>

//           {/* Right Map */}
//           <div className="w-full h-[350px] rounded-md overflow-hidden shadow-md border border-[#8D2032]">
//             <iframe
//               title="Ambika Niketan Temple"
//               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.487518763924!2d72.80897231476394!3d21.160173985926834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f9fc02e5e5f%3A0x6f8a4a1d5e69d3dd!2sAmbika%20Niketan%20Temple!5e0!3m2!1sen!2sin!4v1634053632000!5m2!1sen!2sin"
//               width="100%"
//               height="100%"
//               style={{ border: 0 }}
//               allowFullScreen=""
//               loading="lazy"
//             ></iframe>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;
