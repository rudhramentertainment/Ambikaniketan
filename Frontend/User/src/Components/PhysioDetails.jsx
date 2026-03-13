import React, { useState } from "react";
import api from "../api.js";
import toast from "react-hot-toast";
import { useLoader } from "../context/LoaderContext.jsx";
import { useTranslation } from "react-i18next";

const PhysioDetails = () => {
  const { t } = useTranslation();
  const [showTerms, setShowTerms] = useState(false);
  const { showLoader, hideLoader } = useLoader();


  // Static UI content
  const stats = [
    { img: "/Physio/therapy-session.jpg", text: t("physioStats.stat1") },
    { img: "/Physio/exercise.jpg", text: t("physioStats.stat2") },
    { img: "/Physio/therapy-equipment.jpg", text: t("physioStats.stat3") },
  ];

  const otherExpenses = [
    { img: "/Physio/maintenance.jpg", text: t("physioStats.exp1") },
    { img: "/Physio/electricity.jpg", text: t("physioStats.exp2") },
    { img: "/Physio/salaries.jpg", text: t("physioStats.exp3") },
    { img: "/Physio/other-expenses.jpg", text: t("physioStats.exp4") },
  ];

  const monthlyRequirement = [
    { name: t("physioStats.req1Name"), amount: t("physioStats.req1Amt") },
    { name: t("physioStats.req2Name"), amount: t("physioStats.req2Amt") },
    { name: t("physioStats.req3Name"), amount: t("physioStats.req3Amt") },
    { name: t("physioStats.req4Name"), amount: t("physioStats.req4Amt") },
  ];

  // Form state
  const [amountTop, setAmountTop] = useState("");
  const [dropdownPurpose, setDropdownPurpose] = useState("");
  const [specialOccasionText] = useState("Sponsor 10 Therapy Sessions");
  const [specialOccasionAmount] = useState("5000");
  const [manualAnyAmount, setManualAnyAmount] = useState("");
  const [manualPurposeAny, setManualPurposeAny] = useState("");
  const [sevaDate, setSevaDate] = useState("");
  const [dob, setDob] = useState("");

  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");

  const [want80G, setWant80G] = useState(false);
  const [wantVisit, setWantVisit] = useState(false);
  const [wantUpdates, setWantUpdates] = useState(false);

  // Dropdown purposes + amounts
  const dropdownAmountMap = {
    "Sponsor 5 Sessions": 2500,
    "Sponsor 10 Sessions": 5000,
    "Support Equipment Maintenance": 3000,
  };

  const dropdownOptions = [
    { key: "Sponsor 5 Sessions", label: t("physioDonation.purpose1") },
    { key: "Sponsor 10 Sessions", label: t("physioDonation.purpose2") },
    { key: "Support Equipment Maintenance", label: t("physioDonation.purpose3") },
  ];

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);
  const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);
  const toNumberSafe = (v) => {
    const n = Number(String(v).replace(/,/g, "").trim());
    return Number.isFinite(n) ? n : NaN;
  };

  const computeFinalPurposeAndAmount = () => {
    const purpose =
      (manualPurposeAny && manualPurposeAny.trim()) ||
      (dropdownPurpose && dropdownPurpose.trim()) ||
      "";

    let amount = NaN;
    if (manualAnyAmount && String(manualAnyAmount).trim() !== "") {
      amount = toNumberSafe(manualAnyAmount);
    } else if (amountTop && String(amountTop).trim() !== "") {
      amount = toNumberSafe(amountTop);
    } else if (dropdownPurpose && dropdownAmountMap[dropdownPurpose]) {
      amount = dropdownAmountMap[dropdownPurpose];
    } else {
      amount = NaN;
    }

    const hasManual = !!(manualAnyAmount && String(manualAnyAmount).trim() !== "");
    const hasOtherAmount = !!(
      (amountTop && String(amountTop).trim() !== "") ||
      (dropdownPurpose && String(dropdownPurpose).trim() !== "")
    );

    return { purpose, amount, hasManual, hasOtherAmount };
  };

  const onManualAmountChange = (val) => {
    setManualAnyAmount(val);
    if (val && (amountTop || dropdownPurpose)) {
      toast.warning("Manual amount entered — it will override other selections.");
    }
  };

  const onAmountTopChange = (val) => {
    setAmountTop(val);
    if (val && manualAnyAmount) toast("Manual amount present. Clear it if you want top amount used.");
  };

  const onDropdownChange = (val) => {
    setDropdownPurpose(val);
    if (val && manualAnyAmount) toast("Manual amount present. Clear it if you want dropdown amount used.");
  };


  const handleDonate2 = async () => {
    toast.error("🚫 Donation will start soon!");
  }
  const handleDonate = async () => {
    const { purpose, amount, hasManual, hasOtherAmount } = computeFinalPurposeAndAmount();

    if (hasManual && hasOtherAmount) {
      toast.error("Clear one field before proceeding — manual or dropdown/top amount.");
      return;
    }
    if (!purpose) return toast.error("Purpose is required.");
    if (!Number.isFinite(amount) || amount <= 0) return toast.error("Enter a valid amount.");
    if (!donorName || donorName.trim().length < 2) return toast.error("Enter donor name.");
    if (!donorEmail || !isValidEmail(donorEmail)) return toast.error("Enter valid email.");
    if (!donorPhone || !isValidPhone(donorPhone)) return toast.error("Enter valid 10-digit phone.");
    if (!want80G || !wantVisit || !wantUpdates)
      return toast.error("Please check all consent boxes to proceed.");

    try {
      showLoader(); // ✅ show loader at start

      const payload = {
        amount,
        donorName: donorName.trim(),
        donorEmail: donorEmail.trim(),
        donorPhone: donorPhone.trim(),
        purpose: purpose.trim(),
      };

      const createRes = await api.post("/donate/create-order", payload);
      const createData = createRes.data || {};
      const orderId = createData.orderId;
      const keyId = createData.keyId;
      const donationId = createData.donationId;

      if (!orderId || !keyId || !donationId) throw new Error("Invalid order data from server.");

      const ok = await loadRazorpayScript();
      if (!ok) throw new Error("Failed to load Razorpay SDK.");

      hideLoader();
      const options = {
        key: keyId,
        amount: Math.round(amount * 100),
        currency: "INR",
        name: "Physiotherapy Center Support",
        description: purpose,
        order_id: orderId,
        notes: { donationId, sevaDate, dob },
        prefill: { name: donorName, email: donorEmail, contact: donorPhone },
        handler: async (response) => {
          try {
            showLoader(); // ✅ show loader during verification
            await api.post("/donate/verify", {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              donationId,
            });
            toast.success("🎉 Donation successful. Thank you!");
            // reset form
            setManualAnyAmount("");
            setManualPurposeAny("");
            setAmountTop("");
            setDropdownPurpose("");
            setSevaDate("");
            setDob("");
            setDonorName("");
            setDonorEmail("");
            setDonorPhone("");
            setWant80G(false);
            setWantVisit(false);
            setWantUpdates(false);
          } catch (err) {
            toast.error("Payment verified but server confirmation failed.");
          } finally {
            hideLoader(); // ✅ always hide loader after verification
          }
        },
        theme: { color: "#5A2D34" },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (res) => toast.error("Payment failed. Try again."));
      rzp.open();
    } catch (err) {
      console.error("Donation error:", err);
      toast.error(err.message || "Something went wrong.");
    } finally {
      hideLoader(); // ✅ always hide loader at the end
    }
  };

  const isDonateDisabled = () => !want80G || !wantVisit || !wantUpdates;

  return (
    <section
      className="relative w-full py-12 px-4 sm:px-8 lg:px-16 text-center"
      style={{
        backgroundColor: "#f97316",
        backgroundImage: "url('/donationtexture.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "contain",
      }}
    >
      <div className="relative max-w-6xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {stats.map((item, i) => (
            <div key={i} className="bg-white rounded-md shadow-lg flex flex-col overflow-hidden">
              <div className="aspect-square w-full">
                <img src={item.img} alt={item.text} className="w-full h-full object-cover" />
              </div>
              <div className="bg-red-900 text-white py-3 px-4 text-sm sm:text-base font-medium">
                {item.text}
              </div>
            </div>
          ))}
        </div>

        {/* Other Expenses */}
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-8 text-white">
          {t("physioStats.expTitle")}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {otherExpenses.map((item, i) => (
            <div key={i} className="bg-white rounded-md shadow-lg flex flex-col overflow-hidden">
              <div className="aspect-square w-full">
                <img src={item.img} alt={item.text} className="w-full h-full object-cover" />
              </div>
              <div className="bg-yellow-600 text-white py-3 px-2 text-sm sm:text-base font-medium">
                {item.text}
              </div>
            </div>
          ))}
        </div>

        {/* Monthly Requirement */}
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-6 text-white">
          {t("eyeStats.reqTitle")}
        </h2>
        <div className="overflow-x-auto mb-12">
          <table className="w-full max-w-md mx-auto bg-white border border-gray-300">
            <tbody>
              {monthlyRequirement.map((item, i) => (
                <tr key={i} className="border-b border-gray-300">
                  <td className="py-2 px-4 text-left text-red-700 font-medium">{item.name}</td>
                  <td className="py-2 px-4 text-right text-gray-800">{item.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Donation Form */}
        <div className="bg-[#f9f0dc] p-6 sm:p-8 rounded-md shadow-lg max-w-3xl mx-auto text-left mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              type="number"
              step="any"
              value={amountTop}
              onChange={(e) => onAmountTopChange(e.target.value)}
              placeholder={t("donationForm.amountPlaceholder")}
              className="p-2 border border-gray-300 w-full"
            />
            <div className="flex items-center border border-gray-300">
              <select
                className="p-2 w-full outline-none bg-transparent"
                value={dropdownPurpose}
                onChange={(e) => onDropdownChange(e.target.value)}
              >
                <option value="">{t("donationForm.selectPurpose")}</option>
                {dropdownOptions.map(p => <option key={p.key} value={p.key}>{p.label}</option>)}
              </select>
              <span className="px-3 text-gray-600">▼</span>
            </div>
          </div>

          {/* Special Occasion */}
          {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              value={specialOccasionText}
              readOnly
              className="p-2 border border-gray-300 w-full bg-gray-100"
            />
            <input
              type="text"
              value={`${specialOccasionAmount}/-`}
              readOnly
              className="p-2 border border-gray-300 w-full bg-gray-100"
            />
          </div> */}

          {/* Manual Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              type="number"
              value={manualAnyAmount}
              onChange={(e) => onManualAmountChange(e.target.value)}
              placeholder={t("donationForm.anyAmountPlaceholder")}
              className="p-2 border border-gray-300 w-full"
            />
            <input
              type="text"
              value={manualPurposeAny}
              onChange={(e) => setManualPurposeAny(e.target.value)}
              placeholder={t("donationForm.purposePlaceholder")}
              className="p-2 border border-gray-300 w-full"
            />
          </div>

          <h3 className="font-medium mb-2">{t("donationForm.donorDetails")}</h3>
          <input
            type="text"
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder={t("donationForm.donorName")}
            className="p-2 border border-gray-300 w-full mb-3"
          />
          <input
            type="email"
            value={donorEmail}
            onChange={(e) => setDonorEmail(e.target.value)}
            placeholder={t("donationForm.emailId")}
            className="p-2 border border-gray-300 w-full mb-3"
          />


          <input
            type="text"
            value={donorPhone}
            onChange={(e) => setDonorPhone(e.target.value)}
            placeholder={t("donationForm.mobileNumber")}
            className="p-2 border border-gray-300 w-full"
          />



          {/*  */}
        </div>

        {/* Checkboxes & Donate Button */}
        <div className="bg-transparent text-left max-w-3xl mx-auto mb-8">
          <p className="text-white mb-4">
            {t("donationForm.termsConsentText")}{" "}
            <button
              type="button"
              onClick={() => setShowTerms(true)}
              className="underline text-blue-200"
            >
              {t("donationForm.termsLink")}
            </button>
          </p>

          <div className="space-y-3 mb-6 text-white">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="w-4 h-4" checked={want80G} onChange={(e) => setWant80G(e.target.checked)} />
              <span>{t("donationForm.receive80G")}</span>
            </label>

            <label className="flex items-center space-x-2">
              <input type="checkbox" className="w-4 h-4" checked={wantVisit} onChange={(e) => setWantVisit(e.target.checked)} />
              <span>{t("oldAgeDonation.visitFacility") || "I would like to visit the Facility"}</span>
            </label>

            <label className="flex items-center space-x-2">
              <input type="checkbox" className="w-4 h-4" checked={wantUpdates} onChange={(e) => setWantUpdates(e.target.checked)} />
              <span>{t("donationForm.receiveUpdates")}</span>
            </label>
          </div>

          <div className="text-center">
            <button
              disabled={isDonateDisabled()}
              onClick={handleDonate2}
              className={`px-8 py-3 rounded-md shadow transition ${isDonateDisabled()
                  ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                  : "bg-[#5A2D34] text-white"
                }`}
            >
              {t("donationForm.donateNow")}
            </button>
          </div>
        </div>
      </div>

      {/* Terms Modal */}
      {showTerms && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white rounded-md max-w-2xl p-6 text-left overflow-y-auto max-h-[80vh] shadow-lg">
            <h2 className="text-xl font-semibold mb-4">{t("donationForm.termsTitle")}</h2>
            <p className="mb-3">{t("donationForm.term1")}</p>
            <p className="mb-3">{t("physioDonation.term2")}</p>
            <p className="mb-3">{t("donationForm.term3")}</p>
            <p className="mb-3">{t("donationForm.term4")}</p>
            <div className="flex justify-end mt-4">
              <button onClick={() => setShowTerms(false)} className="bg-red-600 text-white px-4 py-2 rounded-md">
                {t("donationForm.closeBtn")}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PhysioDetails;
