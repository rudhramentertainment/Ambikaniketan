import React, { useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
import { MapPin, Phone, Mail, Landmark, Send, Navigation, ArrowUpRight } from "lucide-react";
import { useLoader } from "../context/LoaderContext";
import { useTranslation } from "react-i18next";
import { TRUST_INFO } from "../config/trustInfo";
import { SOCIALS } from "./Header";
import Select from "./Select";

const DEST = "Shri+Ambika+Niketan+Mandir,+Parle+Point,+Athwalines,+Surat,+Gujarat";

const Contact = () => {
  const { t } = useTranslation();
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

  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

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
    if (customLocation.trim()) setFromLocation(customLocation);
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

  const tel = (p) => `tel:${p.replace(/\s/g, "")}`;
  const set = (k) => (e) => setFormData({ ...formData, [k]: e.target.value });

  return (
    <section className="section bg-canvas">
      <div className="container-site">
        <div className="grid overflow-hidden rounded-[24px] bg-white shadow-[var(--shadow-lift)] lg:grid-cols-[0.85fr_1.15fr]">
          {/* Info */}
          <div className="bg-ink p-6 text-white sm:p-10">
            <h2 className="text-2xl font-extrabold !text-white">{t("contactPage.trustName")}</h2>
            <ul className="mt-8 space-y-6 text-[15px]">
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-brand"><MapPin size={20} aria-hidden="true" /></span>
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-white/50 uppercase">{t("contactPage.templeLocation")}</p>
                  <p className="mt-1 leading-relaxed whitespace-pre-line text-white/85">{t("contactPage.address")}</p>
                  <a href={TRUST_INFO.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 py-0.5 font-semibold text-brand hover:underline">
                    {t("ui.footer.getDirections")} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-brand"><Phone size={20} aria-hidden="true" /></span>
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-white/50 uppercase">{t("contactPage.phoneLabel").replace(":", "")}</p>
                  <a href={tel(TRUST_INFO.phonePrimary)} className="mt-1 block text-white/85 hover:text-white">{TRUST_INFO.phonePrimary}</a>
                  <a href={tel(TRUST_INFO.phoneSecondary)} className="block text-white/85 hover:text-white">{TRUST_INFO.phoneSecondary}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-brand"><Mail size={20} aria-hidden="true" /></span>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-[0.14em] text-white/50 uppercase">{t("contactPage.emailLabelContact").replace(":", "")}</p>
                  <a href={`mailto:${TRUST_INFO.officialEmail}`} className="mt-1 block break-all text-white/85 hover:text-white">{TRUST_INFO.officialEmail}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-brand"><Landmark size={20} aria-hidden="true" /></span>
                <div className="text-sm text-white/85">
                  <p className="text-xs font-bold tracking-[0.14em] text-white/50 uppercase">{t("contactPage.trustRegAndPan")}</p>
                  <p className="mt-1">{t("footer.regNumber")} <strong className="text-white">{TRUST_INFO.regNumber}</strong></p>
                  <p>{t("header.panNumber")} <strong className="text-white">{TRUST_INFO.panNumber}</strong></p>
                  <p>{t("header.charityId")} <strong className="text-white">{TRUST_INFO.charityId}</strong></p>
                  <p className="mt-1 text-xs text-white/50">{t("contactPage.bombayTrustsAct")}</p>
                </div>
              </li>
            </ul>
            <div className="mt-8 flex gap-2 border-t border-white/10 pt-6">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-brand">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-10">
            <h2 className="text-2xl font-extrabold">{t("contactPage.sendAMessage")}</h2>
            <p className="mt-1 text-sm text-muted">{t("contactPage.getBackSoon")}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="label">{t("contactPage.nameLabel")}</label>
                <input id="c-name" type="text" required autoComplete="name" value={formData.name} onChange={set("name")} placeholder={t("contactPage.namePlaceholder")} className="field" />
              </div>
              <div>
                <label htmlFor="c-email" className="label">{t("contactPage.emailLabel")}</label>
                <input id="c-email" type="email" required autoComplete="email" value={formData.email} onChange={set("email")} placeholder={t("contactPage.emailPlaceholder")} className="field" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-subject" className="label">{t("contactPage.subjectLabel")}</label>
                <input id="c-subject" type="text" required value={formData.subject} onChange={set("subject")} placeholder={t("contactPage.subjectPlaceholder")} className="field" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-message" className="label">{t("contactPage.messageLabel")}</label>
                <textarea id="c-message" rows={5} required value={formData.message} onChange={set("message")} placeholder={t("contactPage.messagePlaceholder")} className="field resize-y" />
              </div>
            </div>
            <button type="submit" className="btn btn-dark btn-lg mt-6 w-full sm:w-auto">
              <Send size={18} aria-hidden="true" /> {t("contactPage.submitBtn")}
            </button>
          </form>
        </div>

        {/* Route map */}
        <div className="card mt-8 overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex flex-wrap items-center gap-3">
              <label id="c-from-label" htmlFor="c-from" className="text-sm font-bold text-ink">{t("contactPage.startFrom")}</label>
              <Select id="c-from" size="sm" aria-labelledby="c-from-label" onChange={handleLocationChange}>
                {presets.map((p) => (
                  <option key={p.value} value={p.value}>{p.label}</option>
                ))}
                <option value="custom">{t("contactPage.customLocation")}</option>
              </Select>
              {isCustom && (
                <span className="flex items-center gap-2">
                  <input
                    type="text"
                    aria-label={t("contactPage.enterStartLocation")}
                    value={customLocation}
                    onChange={(e) => setCustomLocation(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleCustomSubmit(e)}
                    placeholder={t("contactPage.enterStartLocation")}
                    className="field !h-10 text-sm"
                  />
                  <button type="button" onClick={handleCustomSubmit} className="btn btn-dark btn-sm">{t("contactPage.setRoute")}</button>
                </span>
              )}
            </div>
            <a
              href={`https://www.google.com/maps/dir/${encodeURIComponent(fromLocation)}/${DEST}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm self-start sm:self-auto"
            >
              <Navigation size={16} aria-hidden="true" /> Open in Maps
            </a>
          </div>
          <iframe
            key={fromLocation}
            title={`Route from ${fromLocation} to Shri Ambika Niketan Mandir`}
            src={`https://maps.google.com/maps?saddr=${encodeURIComponent(fromLocation)}&daddr=${DEST}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[360px] w-full border-0 md:h-[460px]"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
