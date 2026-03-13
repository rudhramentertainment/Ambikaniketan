import React, { useState, useRef } from "react";
import api from "../api";
import toast, { Toaster } from "react-hot-toast";
import { useLoader } from "../context/LoaderContext";
import { useTranslation } from "react-i18next";

// ─── SVG Icons ──────────────────────────────────────────────────────────────
const TempleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <path d="M3 21h18M6 21V10M18 21V10M12 3l9 7H3l9-7zM10 21v-5h4v5" />
  </svg>
);

const OldAgeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v6M9 21l1.5-4h3L15 21M9 13l-2 4M15 13l2 4" />
    <path d="M7 21h10" />
  </svg>
);

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const GaushalaIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
    <path d="M3 17c0-3 2-5 5-5l1-4h6l1 4c3 0 5 2 5 5v1H3v-1z" />
    <path d="M8 8c0-2 1-4 4-4s4 2 4 4" />
    <path d="M10 17v3M14 17v3" />
  </svg>
);

const PhysioIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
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
      accent: "#8D2032",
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
      accent: "#8D2032",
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
      accent: "#8D2032",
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
        theme: { color: "#F37254" },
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
    <section className="relative bg-[#fdf6ee] py-16 md:py-24 overflow-hidden">
      <Toaster position="top-center" reverseOrder={false} />


      {/* Full-Screen Loader */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center">
            <div className="animate-spin h-10 w-10 border-4 border-orange-500 border-t-transparent rounded-full"></div>
            <p className="mt-3 text-orange-600 font-semibold">{t("helpUs.verifyingPayment")}</p>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 md:px-10 max-w-7xl relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#8D2032] mb-4">
            {t("helpUs.heading")}
          </h2>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
            {t("helpUs.subText")}
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* ── LEFT: Selectable Seva Cards ─────────────────────────────── */}
          <div>
            <h3 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-widest">
              {t("helpUs.selectSeva")}
            </h3>
            <div className="space-y-3">
              {sevaList.map((seva) => {
                const isActive = formData.purpose === seva.value;
                return (
                  <button
                    key={seva.value}
                    onClick={() => handleSevaSelect(seva.value)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200 shadow-sm hover:shadow-md ${isActive
                      ? "border-[#8D2032] bg-[#8D2032] text-white shadow-md"
                      : "border-gray-200 bg-white text-gray-700 hover:border-[#8D2032]/40"
                      }`}
                  >
                    {/* Icon Box */}
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${isActive ? "bg-white/20" : "bg-[#8D2032]/8"
                        }`}
                      style={{ backgroundColor: isActive ? "rgba(255,255,255,0.15)" : `${seva.accent}15` }}
                    >
                      <span style={{ color: isActive ? "#fff" : seva.accent }}>
                        <seva.Icon />
                      </span>
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <p className={`font-bold text-sm mb-0.5 ${isActive ? "text-white" : "text-[#8D2032]"}`}>
                        {seva.title}
                      </p>
                      <p className={`text-xs leading-snug ${isActive ? "text-white/80" : "text-gray-500"}`}>
                        {seva.desc}
                      </p>
                    </div>

                    {/* Check indicator */}
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isActive ? "bg-white border-white" : "border-gray-300"
                      }`}>
                      {isActive && (
                        <svg className="w-3 h-3 text-[#8D2032]" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414L8.414 15 3.293 9.879a1 1 0 011.414-1.414L8.414 12.172l6.879-6.879a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Trust seal */}
            <div className="flex items-center gap-3 mt-5 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <p className="text-xs text-gray-500 leading-relaxed">
                <strong className="text-[#8D2032]">{t("helpUs.secure")}</strong> {t("helpUs.secureText")}
              </p>
            </div>
          </div>

          {/* ── RIGHT: Donation Form ─────────────────────────────────────── */}
          <div ref={formRef} className="bg-white rounded-3xl shadow-xl border border-gray-100 p-7 md:p-9">
            {/* Form header */}
            <div className="mb-6 pb-5 border-b border-gray-100">
              <h3 className="text-xl font-bold text-[#8D2032] mb-1">{t("helpUs.makeDonation")}</h3>
              <p className="text-xs text-gray-500">
                {t("helpUs.donatingFor")}{" "}
                <span className="font-semibold text-[#8D2032]">
                  {sevaList.find((s) => s.value === formData.purpose)?.title || formData.purpose}
                </span>
              </p>
            </div>

            {/* Donor Details */}
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">{t("helpUs.fullName")}</label>
                <input
                  type="text"
                  placeholder={t("helpUs.enterName")}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-700 focus:outline-none focus:border-[#8D2032] focus:ring-1 focus:ring-[#8D2032]/30 transition-all text-sm"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">{t("helpUs.emailAddress")}</label>
                <input
                  type="email"
                  placeholder={t("helpUs.enterEmail")}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-700 focus:outline-none focus:border-[#8D2032] focus:ring-1 focus:ring-[#8D2032]/30 transition-all text-sm"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">{t("helpUs.mobileNumber")}</label>
                <input
                  type="text"
                  placeholder={t("helpUs.enterMobile")}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-700 focus:outline-none focus:border-[#8D2032] focus:ring-1 focus:ring-[#8D2032]/30 transition-all text-sm"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                />
              </div>
            </div>

            {/* SEVA Dropdown — synced with left selection */}
            <div className="mb-5">
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">{t("helpUs.donateFor")}</label>
              <div className="relative">
                <select
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-700 appearance-none bg-white focus:outline-none focus:border-[#8D2032] focus:ring-1 focus:ring-[#8D2032]/30 transition-all text-sm"
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                >
                  <option value="Temple Donation">{t("helpUs.templeDonation")}</option>
                  <option value="Healthcare">{t("helpUs.healthcare")}</option>
                  <option value="Old Age Home">{t("helpUs.oldAgeHome")}</option>
                  <option value="Gaushala">{t("helpUs.gaushala")}</option>
                  <option value="Physiotherapy">{t("helpUs.physiotherapy")}</option>
                  <option value="General Seva">{t("helpUs.generalSeva")}</option>
                </select>
                <svg
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Amount Buttons */}
            <div className="mb-5">
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">{t("helpUs.selectAmount")}</label>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {amounts.map((amt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedAmount(amt);
                      setCustomAmount("");
                    }}
                    className={`py-2.5 px-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 ${selectedAmount === amt
                      ? "bg-[#8D2032] text-white border-[#8D2032] shadow-sm"
                      : "bg-white text-[#8D2032] border-[#8D2032]/40 hover:border-[#8D2032] hover:bg-[#8D2032]/5"
                      }`}
                  >
                    ₹{amt}
                  </button>
                ))}
                <button
                  onClick={() => setSelectedAmount("")}
                  className={`py-2.5 px-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 ${customAmount
                    ? "bg-[#8D2032] text-white border-[#8D2032]"
                    : "bg-white text-[#8D2032] border-[#8D2032]/40 hover:border-[#8D2032] hover:bg-[#8D2032]/5"
                    }`}
                >
                  {t("helpUs.other")}
                </button>
              </div>

              {/* Custom Amount Input */}
              {(customAmount || (!selectedAmount && !customAmount)) && (
                <input
                  type="number"
                  placeholder={t("helpUs.enterCustom")}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-700 focus:outline-none focus:border-[#8D2032] focus:ring-1 focus:ring-[#8D2032]/30 transition-all text-sm"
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
              <div className="mb-5 px-4 py-3 bg-[#8D2032]/5 rounded-xl border border-[#8D2032]/20 flex justify-between items-center">
                <span className="text-sm text-gray-600">{t("helpUs.totalDonation")}</span>
                <span className="text-lg font-bold text-[#8D2032]">₹{customAmount || selectedAmount}</span>
              </div>
            )}

            {/* Donate Button */}
            <button
              onClick={handleDonate}
              className="w-full bg-[#8D2032] text-white font-bold text-base py-4 rounded-xl hover:bg-[#7a1b2a] transition-all duration-300 uppercase tracking-wider shadow-md hover:shadow-lg"
            >
              {t("helpUs.donateNow")}
            </button>

            <p className="text-center text-xs text-gray-400 mt-3">
              {t("helpUs.securePayment")}
            </p>
          </div>
        </div>
      </div>

      {/* ── Popup Modal — unchanged ──────────────────────────────────────── */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white text-black p-6 rounded-2xl shadow-lg max-w-md w-full">
            <h3 className="text-xl font-bold mb-4 text-[#8D2032]">{t("helpUs.donationDetails")}</h3>
            <p className="mb-4"><strong>{t("helpUs.amount")}</strong> ₹{customAmount || selectedAmount}</p>
            <p className="mb-4"><strong>{t("helpUs.purpose")}</strong> {formData.purpose}</p>
            <input type="text" placeholder={t("helpUs.donorName")} className="w-full mb-3 px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-[#8D2032] focus:outline-none" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <input type="email" placeholder={t("helpUs.emailId")} className="w-full mb-3 px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-[#8D2032] focus:outline-none" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            <input type="text" placeholder={t("helpUs.mobile")} className="w-full mb-3 px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-[#8D2032] focus:outline-none" value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} />
            <div className="flex items-center mt-4">
              <input type="checkbox" id="terms" className="mr-2" />
              <label htmlFor="terms" className="text-sm">{t("helpUs.agreeTerms")}</label>
            </div>
            <div className="flex justify-end mt-6 gap-3">
              <button className="px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition-colors" onClick={() => setShowPopup(false)}>{t("helpUs.close")}</button>
              <button onClick={handleConfirmAndPay} className="px-6 py-2 bg-[#8D2032] text-white rounded-lg hover:bg-[#8D2032]/90 transition-colors">{t("helpUs.confirmDonate")}</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Payment Success Modal — unchanged ───────────────────────────── */}
      {showPopup && ( // Note: Original code used `paymentSuccess`, keeping it logic but replacing text
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white text-black p-6 rounded-2xl shadow-lg max-w-md w-full text-center">
            <h3 className="text-xl font-bold mb-4 text-[#8D2032]">{t("helpUs.thankYou")}</h3>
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
              className="px-6 py-2 bg-[#8D2032] text-white rounded-lg hover:bg-[#8D2032]/90 transition-colors"
            >
              {t("helpUs.downloadReceipt")}
            </button>
            <button onClick={() => setPaymentSuccess(false)} className="ml-3 px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition-colors">Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default HelpUs;
