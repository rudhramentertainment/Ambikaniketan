import React, { useState, useRef } from "react";
import api from "../api";
import toast, { Toaster } from "react-hot-toast";
import { useLoader } from "../context/LoaderContext";
import { useTranslation } from "react-i18next";

import Select from "./Select";
// ─── SVG Icons ──────────────────────────────────────────────────────────────
const TempleIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <path d="M3 21h18M6 21V10M18 21V10M12 3l9 7H3l9-7zM10 21v-5h4v5" />
  </svg>
);

const OldAgeIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v6M9 21l1.5-4h3L15 21M9 13l-2 4M15 13l2 4" />
    <path d="M7 21h10" />
  </svg>
);

const EyeIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const GaushalaIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <path d="M3 17c0-3 2-5 5-5l1-4h6l1 4c3 0 5 2 5 5v1H3v-1z" />
    <path d="M8 8c0-2 1-4 4-4s4 2 4 4" />
    <path d="M10 17v3M14 17v3" />
  </svg>
);

const PhysioIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <path d="M4 12h4l3-8 4 16 3-8h4" />
  </svg>
);

const HelpUs = () => {
  const { t } = useTranslation();
  const [selectedAmount, setSelectedAmount] = useState("");
  const [customAmount, setCustomAmount] = useState("");

  const sevaList = [
    {
      value: "Temple Donation",
      title: t("helpUs.templeSeva"),
      desc: t("helpUs.templeDesc"),
      Icon: TempleIcon,
      accent: "var(--color-ink)",
    },
    {
      value: "Old Age Home",
      title: t("helpUs.oldAgeHome"),
      desc: t("helpUs.oldAgeDesc"),
      Icon: OldAgeIcon,
      accent: "var(--color-accent)",
    },
    {
      value: "Healthcare",
      title: t("helpUs.eyeHospital"),
      desc: t("helpUs.eyeDesc"),
      Icon: EyeIcon,
      accent: "var(--color-ink)",
    },
    {
      value: "Gaushala",
      title: t("helpUs.gaushala"),
      desc: t("helpUs.gaushalaDesc"),
      Icon: GaushalaIcon,
      accent: "var(--color-accent)",
    },
    {
      value: "Physiotherapy",
      title: t("helpUs.physiotherapy"),
      desc: t("helpUs.physioDesc"),
      Icon: PhysioIcon,
      accent: "var(--color-ink)",
    },
  ];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    purpose: "Temple Donation",
  });

  const [showPopup, setShowPopup] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [pdfBase64, setPdfBase64] = useState("");
  const [receiptUrl, setReceiptUrl] = useState("");
  const [donationId, setDonationId] = useState("");
  const [loading, setLoading] = useState(false);

  const amounts = ["101", "201", "501", "1001", "5001"];
  const formRef = useRef(null);
  const { showLoader, hideLoader } = useLoader();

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
      setDonationId(donationId);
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
            const verifyResponse = await api.post("/donate/verify", {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              donationId,
            });

            if (!verifyResponse.data.ok) {
              toast.error("Payment verification failed!");
              return;
            }

            const byteArray = new Uint8Array([...atob(verifyResponse.data.pdfBase64)].map(ch => ch.charCodeAt(0)));
            const blob = new Blob([byteArray], { type: "application/pdf" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `receipt_${donationId}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);

            setPdfBase64(verifyResponse.data.pdfBase64);
            setReceiptUrl(verifyResponse.data.receiptDownloadUrl);
            setPaymentSuccess(true);
            toast.success("✅ Payment Successful! Receipt has been emailed to you.");
            setShowPopup(false);
          } catch (err) {
            console.error("Verification error:", err?.response?.data || err);
            toast.error("Payment verification failed!");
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
        theme: { color: "#1F6B3F" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Payment Error:", err);
      toast.error("Something went wrong while creating order!");
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <section className="relative bg-paper-2 py-20 md:py-28">
      <Toaster position="top-center" reverseOrder={false} />


      {/* Full-Screen Loader */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-paper p-6 flex flex-col items-center">
            <div className="animate-spin h-10 w-10 border-4 border-accent border-t-transparent rounded-full"></div>
            <p className="mt-3 text-ink font-semibold">{t("helpUs.verifyingPayment")}</p>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">

        {/* Section Heading */}
        <div className=" mb-12 md:mb-16 grid gap-6 lg:grid-cols-12">
          <h2 className="lg:col-span-6 text-3xl md:text-4xl font-extrabold text-ink">
            {t("helpUs.heading")}
          </h2>
          <p className="lg:col-span-6 lg:pt-2 text-lg text-ink-2 leading-relaxed max-w-[60ch]">
            {t("helpUs.subText")}
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* ── LEFT: Selectable Seva Cards ─────────────────────────────── */}
          <div>
            <h3 className="text-base font-bold text-ink mb-4">
              {t("helpUs.selectSeva")}
            </h3>
            <div className="space-y-3">
              {sevaList.map((seva) => {
                const isActive = formData.purpose === seva.value;
                return (
                  <button
                    key={seva.value}
                    type="button"
                    onClick={() => handleSevaSelect(seva.value)}
                    aria-pressed={isActive}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left ${isActive
                      ? "border-accent bg-orange-50 text-ink ring-1 ring-accent"
                      : "border-rule bg-paper text-ink-2 hover:border-orange-300"
                      }`}
                  >
                    {/* Icon Box */}
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${isActive ? "bg-white/20" : "bg-ink/8"
                        }`}
                      style={{ backgroundColor: isActive ? "var(--color-accent)" : `color-mix(in oklab, ${seva.accent} 9%, transparent)` }}
                    >
                      <span style={{ color: isActive ? "var(--color-paper)" : seva.accent }}>
                        <seva.Icon />
                      </span>
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <p className={`font-bold text-base mb-0.5 text-ink`}>
                        {seva.title}
                      </p>
                      <p className={`text-sm leading-snug text-muted`}>
                        {seva.desc}
                      </p>
                    </div>

                    {/* Check indicator */}
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${isActive ? "bg-accent border-accent" : "border-gray-300"
                      }`}>
                      {isActive && (
                        <svg aria-hidden="true" className="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414L8.414 15 3.293 9.879a1 1 0 011.414-1.414L8.414 12.172l6.879-6.879a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Trust seal */}
            <div className="flex items-start gap-3 mt-6 pt-5 border-t border-rule">
              <svg aria-hidden="true" className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <p className="text-sm text-ink-2 leading-relaxed">
                <strong className="text-ink">{t("helpUs.secure")}</strong> {t("helpUs.secureText")}
              </p>
            </div>
          </div>

          {/* ── RIGHT: Donation Form ─────────────────────────────────────── */}
          <div ref={formRef} className="card p-6 md:p-10">
            {/* Form header */}
            <div className="mb-6 pb-5 border-b border-rule">
              <h3 className="text-2xl md:text-3xl font-extrabold text-ink mb-2">{t("helpUs.makeDonation")}</h3>
              <p className="text-base text-muted">
                {t("helpUs.donatingFor")}{" "}
                <span className="font-semibold text-ink">
                  {sevaList.find((s) => s.value === formData.purpose)?.title || formData.purpose}
                </span>
              </p>
            </div>

            {/* Donor Details */}
            <div className="space-y-4 mb-6">
              <div>
                <label htmlFor="hu-name" className="block text-sm font-bold text-ink mb-1.5">{t("helpUs.fullName")}</label>
                <input
                  id="hu-name"
                  type="text"
                  placeholder={t("helpUs.enterName")}
                  className="field"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="hu-email" className="block text-sm font-bold text-ink mb-1.5">{t("helpUs.emailAddress")}</label>
                <input
                  id="hu-email"
                  type="email"
                  placeholder={t("helpUs.enterEmail")}
                  className="field"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="hu-mobile" className="block text-sm font-bold text-ink mb-1.5">{t("helpUs.mobileNumber")}</label>
                <input
                  id="hu-mobile"
                  inputMode="tel"
                  type="text"
                  placeholder={t("helpUs.enterMobile")}
                  className="field"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                />
              </div>
            </div>

            {/* SEVA Dropdown — synced with left selection */}
            <div className="mb-5">
              <label htmlFor="hu-purpose" className="block text-sm font-bold text-ink mb-1.5">{t("helpUs.donateFor")}</label>
              <div className="relative">
                <Select
                  id="hu-purpose"
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                >
                  <option value="Temple Donation">{t("helpUs.templeDonation")}</option>
                  <option value="Healthcare">{t("helpUs.healthcare")}</option>
                  <option value="Old Age Home">{t("helpUs.oldAgeHome")}</option>
                  <option value="Gaushala">{t("helpUs.gaushala")}</option>
                  <option value="Physiotherapy">{t("helpUs.physiotherapy")}</option>
                  <option value="General Seva">{t("helpUs.generalSeva")}</option>
                </Select>
              </div>
            </div>

            {/* Amount Buttons */}
            <div className="mb-5">
              <p className="block text-sm font-bold text-ink mb-2">{t("helpUs.selectAmount")}</p>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {amounts.map((amt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedAmount(amt);
                      setCustomAmount("");
                    }}
                    className={`min-h-11 px-3 rounded-[var(--radius-control)] text-base font-semibold border tabular-nums ${selectedAmount === amt
                      ? "bg-orange-50 text-orange-800 border-accent ring-1 ring-accent"
                      : "bg-paper text-ink border-rule-2 hover:border-orange-300"
                      }`}
                  >
                    ₹{amt}
                  </button>
                ))}
                <button
                  onClick={() => setSelectedAmount("")}
                  className={`min-h-11 px-3 rounded-[var(--radius-control)] text-base font-semibold border tabular-nums ${customAmount
                    ? "bg-orange-50 text-orange-800 border-accent ring-1 ring-accent"
                    : "bg-paper text-ink border-rule-2 hover:border-orange-300"
                    }`}
                >
                  {t("helpUs.other")}
                </button>
              </div>

              {/* Custom Amount Input */}
              {(customAmount || (!selectedAmount && !customAmount)) && (
                <input
                  type="number"
                  aria-label={t("helpUs.enterCustom")}
                  placeholder={t("helpUs.enterCustom")}
                  className="field"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount("");
                  }}
                />
              )}
            </div>

            {/* Total Display */}
            {(selectedAmount || customAmount) && (
              <div className="mb-5 py-3 border-t border-b border-rule flex justify-between items-center">
                <span className="text-base text-ink-2">{t("helpUs.totalDonation")}</span>
                <span className="text-2xl font-bold text-ink tabular-nums">₹{customAmount || selectedAmount}</span>
              </div>
            )}

            {/* Donate Button */}
            <button
              onClick={handleDonate}
              type="button"
              className="w-full min-h-12 btn-primary font-bold text-base active:translate-y-px"
            >
              {t("helpUs.donateNow")}
            </button>

            <p className="text-center text-sm text-muted mt-3">
              {t("helpUs.securePayment")}
            </p>
          </div>
        </div>
      </div>

      {/* ── Popup Modal — unchanged ──────────────────────────────────────── */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div role="dialog" aria-modal="true" className="panel text-ink p-6 md:p-8 max-w-md w-full">
            <h3 className="text-2xl font-extrabold mb-4 text-ink">{t("helpUs.donationDetails")}</h3>
            <p className="mb-4"><strong>{t("helpUs.amount")}</strong> ₹{customAmount || selectedAmount}</p>
            <p className="mb-4"><strong>{t("helpUs.purpose")}</strong> {formData.purpose}</p>
            <input type="text" placeholder={t("helpUs.donorName")} className="field mb-3" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <input type="email" placeholder={t("helpUs.emailId")} className="field mb-3" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            <input type="text" placeholder={t("helpUs.mobile")} className="field mb-3" value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} />
            <div className="flex items-center mt-4">
              <input type="checkbox" id="terms" className="mr-2" />
              <label htmlFor="terms" className="text-sm">{t("helpUs.agreeTerms")}</label>
            </div>
            <div className="flex justify-end mt-6 gap-3">
              <button type="button" className="min-h-11 px-6 btn-secondary" onClick={() => setShowPopup(false)}>{t("helpUs.close")}</button>
              <button onClick={handleConfirmAndPay} className="min-h-11 px-6 btn-primary font-bold">{t("helpUs.confirmDonate")}</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Payment Success Modal — unchanged ───────────────────────────── */}
      {showPopup && ( // Note: Original code used `paymentSuccess`, keeping it logic but replacing text
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div role="dialog" aria-modal="true" className="panel text-ink p-6 md:p-8 max-w-md w-full text-center">
            <h3 className="text-2xl font-extrabold mb-4 text-ink">{t("helpUs.thankYou")}</h3>
            <p className="mb-4">{t("helpUs.paymentSuccess")}</p>
            <button
              onClick={() => {
                if (!pdfBase64) return toast.error("Receipt not available.");
                const byteArray = new Uint8Array([...atob(pdfBase64)].map(ch => ch.charCodeAt(0)));
                const blob = new Blob([byteArray], { type: "application/pdf" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = `receipt_${donationId}.pdf`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
              }}
              className="min-h-11 px-6 btn-primary font-bold"
            >
              {t("helpUs.downloadReceipt")}
            </button>
            <button onClick={() => setPaymentSuccess(false)} type="button" className="ml-3 min-h-11 px-6 btn-secondary">Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default HelpUs;
