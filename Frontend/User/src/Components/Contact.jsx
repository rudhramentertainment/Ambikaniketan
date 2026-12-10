import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../api";
import toast from "react-hot-toast";
import { useLoader } from "../context/LoaderContext";
import { useTranslation } from "react-i18next";
import { TRUST_INFO } from "../config/trustInfo";

import Select from "./Select";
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
    <section className="bg-paper py-20 md:py-28">

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">

        {/* ── Section Heading ─────────────────────────────────────── */}
        <div className=" mb-12 md:mb-16 grid gap-6 lg:grid-cols-12">
          <h2 className="lg:col-span-6 text-3xl md:text-4xl font-extrabold text-ink">
            {t("contactPage.title")}
          </h2>
          <p className="lg:col-span-6 lg:pt-2 text-lg text-ink-2 leading-relaxed max-w-[60ch]">
            {t("contactPage.desc")}
          </p>
        </div>

        {/* ── Contact Info Cards (contact page only) ──────────────── */}
        {isContactPage && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-rule mb-12 md:mb-16">
            {/* Legal Identification Card */}
            <div className="p-6 flex items-start gap-4 border-b sm:border-b-0 lg:border-l lg:first:border-l-0 border-rule">
              <div className="flex-shrink-0 pt-0.5">
                <svg aria-hidden="true" className="w-5 h-5 text-ink" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">{t("contactPage.trustRegAndPan") || "Trust Reg & PAN"}</p>
                <p className="text-base text-ink font-bold tabular-nums">{TRUST_INFO.regNumber}</p>
                <p className="text-sm text-ink-2 tabular-nums mt-0.5">{t("header.panNumber") || "PAN:"} {TRUST_INFO.panNumber}</p>
                <p className="text-sm text-ink-2 tabular-nums mt-0.5">{t("header.charityId") || "Charity ID:"} {TRUST_INFO.charityId}</p>
                <p className="text-sm text-muted mt-1">{t("contactPage.bombayTrustsAct") || "Bombay Public Trusts Act, 1950"}</p>
              </div>
            </div>

            {/* Address */}
            <div className="p-6 flex items-start gap-4 border-b sm:border-b-0 lg:border-l lg:first:border-l-0 border-rule">
              <div className="flex-shrink-0 pt-0.5">
                <svg aria-hidden="true" className="w-5 h-5 text-ink" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">{t("contactPage.trustName") || "Address"}</p>
                <p className="text-base text-ink-2 leading-relaxed whitespace-pre-line">{t("contactPage.address")}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="p-6 flex items-start gap-4 border-b sm:border-b-0 lg:border-l lg:first:border-l-0 border-rule">
              <div className="flex-shrink-0 pt-0.5">
                <svg aria-hidden="true" className="w-5 h-5 text-ink" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">{t("contactPage.phoneLabel") || "Phone"}</p>
                <a href={`tel:${TRUST_INFO.phonePrimary}`} className="block text-base text-ink-2 hover:text-accent tabular-nums">{TRUST_INFO.phonePrimary}</a>
                <a href={`tel:${TRUST_INFO.phoneSecondary}`} className="block text-base text-ink-2 hover:text-accent tabular-nums">{TRUST_INFO.phoneSecondary}</a>
              </div>
            </div>

            {/* Email */}
            <div className="p-6 flex items-start gap-4 border-b sm:border-b-0 lg:border-l lg:first:border-l-0 border-rule">
              <div className="flex-shrink-0 pt-0.5">
                <svg aria-hidden="true" className="w-5 h-5 text-ink" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">{t("contactPage.emailLabelContact") || "Official Email"}</p>
                <a href={`mailto:${TRUST_INFO.officialEmail}`} className="text-base text-ink-2 hover:text-accent break-all">{TRUST_INFO.officialEmail}</a>
              </div>
            </div>
          </div>
        )}

        {/* ── Two-Column: Form + Map ──────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-stretch">

          {/* LEFT: Contact Form */}
          <div className="card p-6 md:p-10">
            <div className="mb-7 pb-5 border-b border-rule">
              <h3 className="text-2xl md:text-3xl font-extrabold text-ink mb-2">{t("contactPage.title") || "Send a Message"}</h3>
              <p className="text-base text-muted">We’ll get back to you as soon as possible</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label htmlFor="ct-name" className="block text-sm font-bold text-ink mb-1.5">
                  {t("contactPage.nameLabel")}
                </label>
                <input
                  id="ct-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="field"
                  placeholder={t("contactPage.namePlaceholder")}
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="ct-email" className="block text-sm font-bold text-ink mb-1.5">
                  {t("contactPage.emailLabel")}
                </label>
                <input
                  id="ct-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="field"
                  placeholder={t("contactPage.emailPlaceholder")}
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="ct-subject" className="block text-sm font-bold text-ink mb-1.5">
                  {t("contactPage.subjectLabel")}
                </label>
                <input
                  id="ct-subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="field"
                  placeholder={t("contactPage.subjectPlaceholder")}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="ct-message" className="block text-sm font-bold text-ink mb-1.5">
                  {t("contactPage.messageLabel")}
                </label>
                <textarea
                  id="ct-message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="field resize-none"
                  placeholder={t("contactPage.messagePlaceholder")}
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full min-h-12 btn-primary text-base active:translate-y-px flex items-center justify-center"
              >
                <span>{t("contactPage.submitBtn")}</span>
              </button>

              {status && (
                <p role="status" className="text-base text-ink-2 py-3 border-t border-rule">{status}</p>
              )}
            </form>
          </div>

          {/* RIGHT: Dynamic Route Map */}
          <div className="relative card overflow-hidden flex flex-col min-h-[480px] lg:min-h-0">

            {/* Route controls at top */}
            <div className="band-saffron px-5 py-4 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                {/* From Label */}
                <div className="flex items-center gap-2 text-white/80 min-w-0">
                  <svg aria-hidden="true" className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="4" />
                  </svg>
                  <label htmlFor="route-from" className="text-sm font-bold">{t("contactPage.startFrom") || "Start From:"}</label>
                </div>

                {/* Preset Dropdown */}
                <Select size="sm"
                  id="route-from"
                  onChange={handleLocationChange}
                >
                  {presets.map((p, idx) => (
                    <option key={idx} value={p.value} className="text-gray-900">{p.label}</option>
                  ))}
                  <option value="custom" className="text-gray-900">{t("contactPage.customLocation") || "Custom Location..."}</option>
                </Select>

                {/* Arrow */}
                <svg aria-hidden="true" className="w-4 h-4 text-white/40 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>

                {/* To Label */}
                <div className="flex items-center gap-2 text-white min-w-0">
                  <svg aria-hidden="true" className="w-4 h-4 flex-shrink-0 text-white/80" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-bold truncate">Shri Ambika Niketan Mandir</span>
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
                    aria-label={t("contactPage.enterStartLocation") || "Enter starting location..."}
                    className="flex-1 bg-paper text-ink text-base min-h-11 px-3 border-none rounded-lg"
                  />
                  <button
                    type="submit"
                    className="min-h-11 px-4 rounded-lg bg-paper text-orange-800 text-sm font-bold hover:bg-orange-50"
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
            <div className="relative z-10 bg-paper border-t border-rule p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="min-w-0">
                  <p className="text-base font-bold text-ink leading-tight truncate">To: Shri Ambika Niketan Mandir</p>
                  <p className="text-sm text-muted truncate whitespace-nowrap">From: {fromLocation.split(',')[0]}</p>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/dir/${encodeURIComponent(fromLocation)}/Shri+Ambika+Niketan+Mandir,+Parle+Point,+Athwalines,+Surat,+Gujarat`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 btn-primary min-h-11 text-sm px-4"
              >
                Open in Maps
              </a>
            </div>
          </div>
        </div>

      </div>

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
//         <h2 className="text-2xl md:text-3xl font-bold text-center text-ink">
//           Get In Touch
//         </h2>

//         {/* ✅ Show Contact Details Only if /contact */}
//         {isContactPage && (
//           <div className="bg-paper border border-ink rounded-lg shadow-md p-6 md:p-10 max-w-2xl mx-auto text-center space-y-4">
//             <h3 className="text-xl md:text-2xl font-semibold text-ink">
//               Shri Ambika Niketan Trust
//             </h3>
//             <p className="text-gray-700 text-base md:text-lg leading-relaxed">
//               Parle Point, Athwalines, <br />
//               Dumas Road, Surat-395007, Gujarat, India.
//             </p>
//             <p className="text-gray-700 text-base md:text-lg leading-relaxed">
//               <span className="font-semibold">Phone:</span>{" "}
//               <a href="tel:+912612226600" className="hover:text-ink">
//                 +91 261 2226600
//               </a>{" "}
//               /{" "}
//               <a href="tel:+916356211188" className="hover:text-ink">
//                 6356211188
//               </a>
//             </p>
//             <p className="text-gray-700 text-base md:text-lg">
//               <span className="font-semibold">Email:</span>{" "}
//               <a
//                 href="mailto:ambikaniketantrust@gmail.com"
//                 className="hover:text-ink"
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
//             className="bg-paper-2 p-6 rounded-md border border-ink shadow-sm space-y-4"
//           >
//             <input
//               type="text"
//               placeholder="Name"
//               value={formData.name}
//               onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//               className="w-full border border-ink p-2 rounded focus:outline-none focus:ring-2 focus:ring-ink"
//             />
//             <input
//               type="email"
//               placeholder="Email"
//               value={formData.email}
//               onChange={(e) =>
//                 setFormData({ ...formData, email: e.target.value })
//               }
//               className="w-full border border-ink p-2 rounded focus:outline-none focus:ring-2 focus:ring-ink"
//             />
//             <input
//               type="text"
//               placeholder="Subject"
//               value={formData.subject}
//               onChange={(e) =>
//                 setFormData({ ...formData, subject: e.target.value })
//               }
//               className="w-full border border-ink p-2 rounded focus:outline-none focus:ring-2 focus:ring-ink"
//             />
//             <textarea
//               placeholder="Message"
//               rows="4"
//               value={formData.message}
//               onChange={(e) =>
//                 setFormData({ ...formData, message: e.target.value })
//               }
//               className="w-full border border-ink p-2 rounded focus:outline-none focus:ring-2 focus:ring-ink"
//             ></textarea>
//             <button
//               type="submit"
//               className="bg-ink text-white px-6 py-2 rounded hover:bg-ink-2 transition"
//             >
//               Submit
//             </button>
//             {status && (
//               <p className="text-sm mt-2 text-center text-gray-700">{status}</p>
//             )}
//           </form>

//           {/* Right Map */}
//           <div className="w-full h-[350px] rounded-2xl overflow-hidden border border-rule">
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
