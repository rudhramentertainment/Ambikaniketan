import React, { useState, useRef } from "react";
import api from "../api";
import toast from "react-hot-toast";
import { ShieldCheck, HeartHandshake, ChevronDown, Lock } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { useLoader } from "../context/LoaderContext";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { goToDonationSuccess, goToDonationFailed } from "../utils/donationResult.js";

// ─── SVG Icons ──────────────────────────────────────────────────────────────
const TempleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M3 21h18M6 21V10M18 21V10M12 3l9 7H3l9-7zM10 21v-5h4v5" />
  </svg>
);

const OldAgeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v6M9 21l1.5-4h3L15 21M9 13l-2 4M15 13l2 4" />
    <path d="M7 21h10" />
  </svg>
);

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const GaushalaIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M3 17c0-3 2-5 5-5l1-4h6l1 4c3 0 5 2 5 5v1H3v-1z" />
    <path d="M8 8c0-2 1-4 4-4s4 2 4 4" />
    <path d="M10 17v3M14 17v3" />
  </svg>
);

const PhysioIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M4 12h4l3-8 4 16 3-8h4" />
  </svg>
);

const HelpUs = ({ showHeading = true }) => {
  const { t } = useTranslation();
  const [selectedAmount, setSelectedAmount] = useState("");
  const [customAmount, setCustomAmount] = useState("");

  const sevaList = [
    {
      value: "Temple Donation",
      title: t("helpUs.templeSeva"),
      desc: t("helpUs.templeDesc"),
      Icon: TempleIcon,
      accent: "#F04452",
    },
    {
      value: "Old Age Home",
      title: t("helpUs.oldAgeHome"),
      desc: t("helpUs.oldAgeDesc"),
      Icon: OldAgeIcon,
      accent: "#FF9100",
    },
    {
      value: "Healthcare",
      title: t("helpUs.eyeHospital"),
      desc: t("helpUs.eyeDesc"),
      Icon: EyeIcon,
      accent: "#F04452",
    },
    {
      value: "Gaushala",
      title: t("helpUs.gaushala"),
      desc: t("helpUs.gaushalaDesc"),
      Icon: GaushalaIcon,
      accent: "#FF9100",
    },
    {
      value: "Physiotherapy",
      title: t("helpUs.physiotherapy"),
      desc: t("helpUs.physioDesc"),
      Icon: PhysioIcon,
      accent: "#F04452",
    },
  ];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    purpose: "Temple Donation",
  });

  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);

  const amounts = ["101", "201", "501", "1001", "5001"];
  const formRef = useRef(null);
  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();

  // When a seva card is clicked, update the purpose and scroll to form on mobile
  const handleSevaSelect = (value) => {
    setFormData((prev) => ({ ...prev, purpose: value }));
    // Auto-scroll to form on mobile (below lg breakpoint = < 1024px)
    if (window.innerWidth < 1024 && formRef.current) {
      setTimeout(() => {
        formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  };

  // ─── Handlers — unchanged ────────────────────────────────────────────────
  const handleDonate = () => {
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
        purpose: formData.purpose,
      });

      if (!orderResponse.data.success) throw new Error("Order creation failed");

      const { keyId, orderId, donationId } = orderResponse.data;
      setShowPopup(false);

      const options = {
        key: keyId,
        amount: finalAmount * 100,
        currency: "INR",
        name: "Shri Ambika Niketan Trust",
        description: formData.purpose,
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
        notes: { purpose: formData.purpose },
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

  const purposeTitle = sevaList.find((s) => s.value === formData.purpose)?.title || formData.purpose;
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
          {/* LEFT: seva cards */}
          <div className="bg-ink p-6 text-white sm:p-10">
            <h3 id="seva-pick" className="text-sm font-bold tracking-[0.14em] uppercase !text-brand">{t("helpUs.selectSeva")}</h3>
            <div role="radiogroup" aria-labelledby="seva-pick" className="mt-5 grid gap-3">
              {sevaList.map((seva) => {
                const isActive = formData.purpose === seva.value;
                return (
                  <button
                    key={seva.value}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => handleSevaSelect(seva.value)}
                    className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${isActive ? "border-white bg-white text-ink" : "border-white/15 bg-white/5 text-white hover:border-white/40"}`}
                  >
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${isActive ? "bg-blush text-brand-dark" : "bg-white/10 text-brand"}`}>
                      <seva.Icon />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-bold">{seva.title}</span>
                      <span className={`mt-0.5 block text-xs leading-snug ${isActive ? "text-muted" : "text-white/60"}`}>{seva.desc}</span>
                    </span>
                    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${isActive ? "border-brand bg-brand" : "border-white/40"}`} aria-hidden="true">
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-white/5 p-4 text-sm text-white/70">
              <ShieldCheck size={20} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              <p>
                <strong className="text-white">{t("ui.form.secureTitle")}.</strong> {t("ui.form.secureText")}
              </p>
            </div>
          </div>

          {/* RIGHT: form */}
          <div ref={formRef} className="scroll-mt-24 bg-white p-6 sm:p-10">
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
                <label htmlFor="hu-purpose" className="label">{t("helpUs.donateFor")}</label>
                <div className="relative">
                  <select id="hu-purpose" className="field appearance-none pr-10" value={formData.purpose} onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}>
                    <option value="Temple Donation">{t("helpUs.templeDonation")}</option>
                    <option value="Healthcare">{t("helpUs.healthcare")}</option>
                    <option value="Old Age Home">{t("helpUs.oldAgeHome")}</option>
                    <option value="Gaushala">{t("helpUs.gaushala")}</option>
                    <option value="Physiotherapy">{t("helpUs.physiotherapy")}</option>
                    <option value="General Seva">{t("helpUs.generalSeva")}</option>
                  </select>
                  <ChevronDown size={18} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                </div>
              </div>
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
                    className={`h-12 rounded-xl border text-[15px] font-bold transition-colors ${selectedAmount === amt ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"}`}
                  >
                    ₹{Number(amt).toLocaleString("en-IN")}
                  </button>
                ))}
                <button
                  type="button"
                  aria-pressed={!selectedAmount}
                  onClick={() => setSelectedAmount("")}
                  className={`h-12 rounded-xl border text-[15px] font-bold transition-colors ${!selectedAmount ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"}`}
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
            <p className="mb-4"><strong>{t("helpUs.purpose")}</strong> {formData.purpose}</p>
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
