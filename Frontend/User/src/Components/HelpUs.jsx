import React, { useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
import { ShieldCheck, HeartHandshake, Lock } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Select from "./Select";
import { useLoader } from "../context/LoaderContext";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { goToDonationSuccess, goToDonationFailed } from "../utils/donationResult.js";
import { motion, AnimatePresence } from "motion/react";
import { PHOTOS, HERO_SLIDES } from "../config/photos";
import { eyePresets } from "./EyeHospitalDonationForm";
import { gaushalaPresets } from "./GaushalaDonationForm";
import { oldAgePresets } from "./OldAgeDonationForm";
import { physioPresets } from "./PhysioDonationForm";

const HelpUs = ({ showHeading = true }) => {
  const { t } = useTranslation();
  const amounts = ["101", "201", "501", "1001", "5001"];
  // amount typed in the homepage donate band, if the donor came from there
  const startAmount = String(useLocation().state?.amount || "");
  const [selectedAmount, setSelectedAmount] = useState(amounts.includes(startAmount) ? startAmount : "");
  const [customAmount, setCustomAmount] = useState(amounts.includes(startAmount) ? "" : startAmount);

  const sevaList = [
    {
      value: "Temple Donation",
      title: t("helpUs.templeSeva"),
      desc: t("helpUs.templeDesc"),
      photo: HERO_SLIDES[0], // Maa Ambika close-up
      // temple has no fixed amounts; these are the activities named in ui.templeSevaDesc
      services: ["aarti", "bhog", "upkeep"].map((k) => ({ key: k === "aarti" ? "Daily Aarti" : k === "bhog" ? "Bhog" : "Temple Upkeep", label: t(`ui.templeServices.${k}`) })),
    },
    {
      value: "Old Age Home",
      title: t("helpUs.oldAgeHome"),
      desc: t("helpUs.oldAgeDesc"),
      photo: HERO_SLIDES[5], // elders at Ananddham
      services: oldAgePresets(t),
    },
    {
      value: "Healthcare",
      title: t("helpUs.eyeHospital"),
      desc: t("helpUs.eyeDesc"),
      photo: { ...HERO_SLIDES[4], pos: "60% center" }, // surgeon at the microscope
      services: eyePresets(t),
    },
    {
      value: "Gaushala",
      title: t("helpUs.gaushala"),
      desc: t("helpUs.gaushalaDesc"),
      photo: PHOTOS.gaushala[2], // Gir cow, face close up
      services: gaushalaPresets(t),
    },
    {
      value: "Physiotherapy",
      title: t("helpUs.physiotherapy"),
      desc: t("helpUs.physioDesc"),
      photo: HERO_SLIDES[6], // therapist with a child
      services: physioPresets(t),
    },
  ];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    purpose: "Temple Donation",
    want80G: false,
    pan: "",
    address: "",
  });
  const [errors80G, setErrors80G] = useState({});
  const set80G = (k, v) => (setFormData((prev) => ({ ...prev, [k]: v })), setErrors80G((e) => ({ ...e, [k]: undefined })));

  const [service, setService] = useState("");
  const activeSeva = sevaList.find((s) => s.value === formData.purpose);
  const services = activeSeva?.services || [];
  // Sent to the backend as one purpose string, e.g. "Gaushala - Feed a cow for a week"
  const fullPurpose = service ? `${formData.purpose} - ${service}` : formData.purpose;
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);

  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();

  const setPurpose = (value) => {
    setFormData((prev) => ({ ...prev, purpose: value }));
    setService("");
  };

  // A service with a set cost fills in that amount; the donor can still change it.
  const pickService = (key) => {
    setService(key);
    const amt = services.find((s) => s.key === key)?.amount;
    if (!amt) return;
    if (amounts.includes(String(amt))) (setSelectedAmount(String(amt)), setCustomAmount(""));
    else (setSelectedAmount(""), setCustomAmount(String(amt)));
  };

  // ─── Handlers — unchanged ────────────────────────────────────────────────
  const handleDonate = () => {
    // 80G receipt is optional; once asked for, PAN and address are required
    if (formData.want80G) {
      const e = {};
      if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(formData.pan)) e.pan = "errPan";
      if (!formData.address.trim()) e.address = "errAddress";
      setErrors80G(e);
      if (Object.keys(e).length) return document.getElementById(`hu-${Object.keys(e)[0]}`)?.focus();
    }
    showLoader();
    toast.error("🚫 Donation will start soon!");
    hideLoader();
  };

  const handleConfirmAndPay = async () => {
    try {
      const finalAmount = customAmount || selectedAmount;

      const orderResponse = await api.post("/donate/create-order", {
        amount: finalAmount,
        donorName: formData.name,
        donorEmail: formData.email,
        donorPhone: formData.mobile,
        purpose: fullPurpose,
        want80G: formData.want80G,
        ...(formData.want80G && { donorPan: formData.pan, donorAddress: formData.address.trim() }),
      });

      if (!orderResponse.data.success) throw new Error("Order creation failed");

      const { keyId, orderId, donationId } = orderResponse.data;
      setShowPopup(false);

      const options = {
        key: keyId,
        amount: finalAmount * 100,
        currency: "INR",
        name: "Shri Ambika Niketan Trust",
        description: fullPurpose,
        order_id: orderId,
        handler: async function (response) {
          setLoading(true);
          try {
            const { data } = await api.post("/donate/verify", {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              donationId,
            });
            goToDonationSuccess(navigate, data);
          } catch (err) {
            console.error("Verification error:", err?.response?.data || err);
            goToDonationFailed(navigate, { reason: err.response?.data?.error, paymentId: response.razorpay_payment_id });
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.mobile,
        },
        notes: { purpose: fullPurpose },
        theme: { color: "#F37254" },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (res) => {
        rzp.close();
        goToDonationFailed(navigate, { reason: res.error?.description });
      });
      rzp.open();
    } catch (err) {
      console.error("Payment Error:", err);
      toast.error("Something went wrong while creating order!");
    }
  };

  const purposeTitle = activeSeva?.title || t("helpUs.generalSeva");
  // "General Seva" (dropdown only) has no entry above, so it shows the sanctum
  const photo = activeSeva?.photo || HERO_SLIDES[2];
  const total = customAmount || selectedAmount;

  return (
    <section className="section bg-white" aria-labelledby={showHeading ? "donate-title" : undefined}>
      {/* Full-Screen Loader */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60" role="status">
          <div className="card flex flex-col items-center p-6">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand border-t-transparent" />
            <p className="mt-3 font-semibold text-ink">{t("helpUs.verifyingPayment")}</p>
          </div>
        </div>
      )}

      <div className="container-site">
        {showHeading && <SectionHeading eyebrow={t("ui.donateEyebrow")} title={<span id="donate-title">{t("helpUs.heading")}</span>} lead={t("helpUs.subText")} />}

        <div className={`${showHeading ? "mt-12" : ""} grid overflow-hidden rounded-[24px] shadow-[var(--shadow-lift)] lg:grid-cols-[1fr_1.05fr]`}>
          {/* LEFT: full photo of the chosen seva (changes with "Donate For"), text over a fade at the foot */}
          <div className="relative isolate flex min-h-[33rem] flex-col justify-end overflow-hidden bg-ink p-6 text-white sm:min-h-[34rem] sm:p-10">
            <AnimatePresence initial={false}>
              <motion.img
                key={formData.purpose}
                src={photo.src}
                srcSet={photo.srcSet}
                sizes="(min-width: 1024px) 600px, 100vw"
                alt={photo.alt}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ objectPosition: photo.pos || "center" }}
                className="absolute inset-0 -z-20 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 -z-10 h-3/5 bg-gradient-to-t from-ink/95 via-ink/60 to-transparent" aria-hidden="true" />
            <p className="text-sm font-semibold text-white/75">{t("helpUs.donatingFor")}</p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight !text-white sm:text-[2rem]">{purposeTitle}</p>
            {activeSeva?.desc && <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">{activeSeva.desc}</p>}
            <div className="mt-6 flex items-start gap-3 border-t border-white/20 pt-5 text-sm text-white/75">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-white" aria-hidden="true" />
              <p>
                <strong className="text-white">{t("ui.form.secureTitle")}.</strong> {t("ui.form.secureText")}
              </p>
            </div>
          </div>

          {/* RIGHT: form */}
          <div className="bg-white p-6 sm:p-10">
            <h3 className="text-2xl font-extrabold tracking-tight">{t("helpUs.makeDonation")}</h3>
            <p className="mt-1 text-sm text-muted">
              {t("helpUs.donatingFor")} <span className="font-semibold text-ink">{purposeTitle}</span>
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="hu-name" className="label">{t("helpUs.fullName")}</label>
                <input id="hu-name" type="text" autoComplete="name" placeholder={t("helpUs.enterName")} className="field" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div>
                <label htmlFor="hu-email" className="label">{t("helpUs.emailAddress")}</label>
                <input id="hu-email" type="email" autoComplete="email" placeholder={t("helpUs.enterEmail")} className="field" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <label htmlFor="hu-mobile" className="label">{t("helpUs.mobileNumber")}</label>
                <input id="hu-mobile" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} placeholder={t("helpUs.enterMobile")} className="field" value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, "") })} />
              </div>
              <div className="sm:col-span-2">
                <label id="hu-purpose-label" htmlFor="hu-purpose" className="label">{t("helpUs.donateFor")}</label>
                <div className="relative">
                  <Select id="hu-purpose" aria-labelledby="hu-purpose-label" value={formData.purpose} onChange={(e) => setPurpose(e.target.value)}>
                    <option value="Temple Donation">{t("helpUs.templeDonation")}</option>
                    <option value="Healthcare">{t("helpUs.healthcare")}</option>
                    <option value="Old Age Home">{t("helpUs.oldAgeHome")}</option>
                    <option value="Gaushala">{t("helpUs.gaushala")}</option>
                    <option value="Physiotherapy">{t("helpUs.physiotherapy")}</option>
                    <option value="General Seva">{t("helpUs.generalSeva")}</option>
                  </Select>
                </div>
              </div>
              {services.length > 0 && (
                <div className="sm:col-span-2">
                  <label id="hu-service-label" htmlFor="hu-service" className="label">{t("ui.form.service")}</label>
                  <Select key={formData.purpose} id="hu-service" aria-labelledby="hu-service-label" value={service} onChange={(e) => pickService(e.target.value)}>
                    <option value="">{t("ui.form.serviceAny")}</option>
                    {services.map((s) => (
                      <option key={s.key} value={s.key}>{s.amount ? `${s.label} · ₹${s.amount.toLocaleString("en-IN")}` : s.label}</option>
                    ))}
                  </Select>
                </div>
              )}
            </div>

            <div className="mt-5 rounded-xl border border-line p-4">
              <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold text-ink">
                <input type="checkbox" className="h-5 w-5 shrink-0 accent-brand" checked={formData.want80G} onChange={(e) => set80G("want80G", e.target.checked)} />
                <span>{t("ui.form.want80G")} <span className="font-normal text-muted">({t("ui.form.optional")})</span></span>
              </label>
              {formData.want80G && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="hu-pan" className="label">{t("ui.form.pan")} <span className="text-brand" aria-hidden="true">*</span></label>
                    <input id="hu-pan" type="text" required maxLength={10} autoCapitalize="characters" spellCheck={false} placeholder="ABCDE1234F" className="field uppercase" value={formData.pan} onChange={(e) => set80G("pan", e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))} aria-invalid={errors80G.pan ? "true" : undefined} aria-describedby={errors80G.pan ? "hu-pan-err" : undefined} />
                    {errors80G.pan && <p id="hu-pan-err" className="field-error">{t(`ui.form.${errors80G.pan}`)}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="hu-address" className="label">{t("ui.form.address")} <span className="text-brand" aria-hidden="true">*</span></label>
                    <textarea id="hu-address" required rows={2} maxLength={300} autoComplete="street-address" className="field h-auto py-3" value={formData.address} onChange={(e) => set80G("address", e.target.value)} aria-invalid={errors80G.address ? "true" : undefined} aria-describedby={errors80G.address ? "hu-address-err" : undefined} />
                    {errors80G.address && <p id="hu-address-err" className="field-error">{t(`ui.form.${errors80G.address}`)}</p>}
                  </div>
                </div>
              )}
            </div>

            <fieldset className="mt-5">
              <legend className="label">{t("helpUs.selectAmount")}</legend>
              <div className="grid grid-cols-3 gap-2">
                {amounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    aria-pressed={selectedAmount === amt}
                    onClick={() => {
                      setSelectedAmount(amt);
                      setCustomAmount("");
                    }}
                    className={`h-12 rounded-xl border text-base font-bold transition-colors ${selectedAmount === amt ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"}`}
                  >
                    ₹{Number(amt).toLocaleString("en-IN")}
                  </button>
                ))}
                <button
                  type="button"
                  aria-pressed={!selectedAmount}
                  onClick={() => setSelectedAmount("")}
                  className={`h-12 rounded-xl border text-base font-bold transition-colors ${!selectedAmount ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"}`}
                >
                  {t("helpUs.other")}
                </button>
              </div>
              {!selectedAmount && (
                <input
                  type="number"
                  min="1"
                  inputMode="numeric"
                  aria-label={t("helpUs.enterCustom")}
                  placeholder={t("helpUs.enterCustom")}
                  className="field mt-3"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount("");
                  }}
                />
              )}
            </fieldset>

            {total && (
              <div className="mt-5 flex items-center justify-between rounded-xl bg-blush px-4 py-3">
                <span className="text-sm font-semibold text-ink">{t("helpUs.totalDonation")}</span>
                <span className="text-xl font-extrabold text-ink">₹{Number(total).toLocaleString("en-IN")}</span>
              </div>
            )}

            <button type="button" onClick={handleDonate} className="btn btn-primary btn-lg mt-6 w-full">
              <HeartHandshake size={20} aria-hidden="true" /> {t("ui.donateNow")}
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
              <Lock size={13} aria-hidden="true" /> {t("ui.form.noExtra")}
            </p>
          </div>
        </div>
      </div>

      {/* ── Popup Modal (kept for the Razorpay flow) ─────────────────────── */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4">
          <div role="dialog" aria-modal="true" aria-labelledby="hu-popup-title" className="card w-full max-w-md p-6">
            <h3 id="hu-popup-title" className="mb-4 text-xl font-extrabold">{t("helpUs.donationDetails")}</h3>
            <p className="mb-2"><strong>{t("helpUs.amount")}</strong> ₹{total}</p>
            <p className="mb-4"><strong>{t("helpUs.purpose")}</strong> {fullPurpose}</p>
            <input type="text" aria-label={t("helpUs.donorName")} placeholder={t("helpUs.donorName")} className="field mb-3" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <input type="email" aria-label={t("helpUs.emailId")} placeholder={t("helpUs.emailId")} className="field mb-3" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            <input type="text" aria-label={t("helpUs.mobile")} placeholder={t("helpUs.mobile")} className="field mb-3" value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} />
            <label className="mt-2 flex items-center gap-2 text-sm">
              <input type="checkbox" className="h-4 w-4 accent-brand" /> {t("helpUs.agreeTerms")}
            </label>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowPopup(false)}>{t("helpUs.close")}</button>
              <button type="button" onClick={handleConfirmAndPay} className="btn btn-primary btn-sm">{t("helpUs.confirmDonate")}</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HelpUs;
