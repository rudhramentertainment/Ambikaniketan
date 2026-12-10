// OldAgeDonate.jsx
import React, { useState } from "react";
import api from "../api.js";
import toast from "react-hot-toast";
import { useLoader } from "../context/LoaderContext.jsx";
import { useTranslation } from "react-i18next";

import Select from "./Select";
/**
 * OldAgeDonate (updated)
 * - Prevents ambiguous submission when both manual and dropdown/top amounts are present.
 * - Shows helpful toasts and requires the user to clear the unwanted value.
 */

const OldAgeDonate = () => {
  const { t } = useTranslation();
  const [showTerms, setShowTerms] = useState(false);
  const { showLoader, hideLoader } = useLoader();

  // --- Static UI data (old-age content) ---
  const stats = [
    { img: "/Vriddhashram/veiddhashram71.jpg", text: t("oldAgeStats.stat1") },
    { img: "/Vriddhashram/builing-maintenance.png", text: t("oldAgeStats.stat2") },
    { img: "/Vriddhashram/medical-expenses.png", text: t("oldAgeStats.stat3") },
  ];

  const otherExpenses = [

    { img: "/Vriddhashram/house-keeping.png", text: t("oldAgeStats.exp1") },
    { img: "/Vriddhashram/veiddhashram68.jpg", text: t("oldAgeStats.exp2") },
    { img: "/Vriddhashram/transportation.png", text: t("oldAgeStats.exp3") },
  ];

  const monthlyRequirement = [
    { name: t("oldAgeStats.req1Name"), amount: t("oldAgeStats.req1Amt") },
    { name: t("oldAgeStats.req2Name"), amount: t("oldAgeStats.req2Amt") },
    { name: t("oldAgeStats.req3Name"), amount: t("oldAgeStats.req3Amt") },
    { name: t("oldAgeStats.req4Name"), amount: t("oldAgeStats.req4Amt") },
  ];

  // --- Form state ---
  const [amountTop, setAmountTop] = useState(""); // top-left amount input
  const [dropdownPurpose, setDropdownPurpose] = useState(""); // dropdown selection

  // special occasion readOnly
  const [specialOccasionText] = useState("Offer a meal on your special occasion");
  const [specialOccasionAmount] = useState("5000");

  const [manualAnyAmount, setManualAnyAmount] = useState(""); // bottom "Any amount of your choice"
  const [manualPurposeAny, setManualPurposeAny] = useState(""); // bottom "Purpose / Note (Optional)"

  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");

  // Required checkboxes
  const [want80G, setWant80G] = useState(false);
  const [wantVisit, setWantVisit] = useState(false);
  const [wantUpdates, setWantUpdates] = useState(false);

  // Map dropdown options -> default amounts (rupees) for Old Age Home
  const dropdownAmountMap = {
    "Food Donation": 1500,
    "Medical Support": 5000,
    "Building Maintenance": 10000,
    "Entertainment Support": 2000,
    "Transportation Support": 3000,
  };

  const dropdownOptions = [
    { key: "Food Donation", label: t("oldAgeDonation.purpose1") },
    { key: "Medical Support", label: t("oldAgeDonation.purpose2") },
    { key: "Building Maintenance", label: t("oldAgeDonation.purpose3") },
    { key: "Entertainment Support", label: t("oldAgeDonation.purpose4") },
    { key: "Transportation Support", label: t("oldAgeDonation.purpose5") },
  ];

  // Load Razorpay script helper
  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  // Validators & helpers
  const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);
  const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);
  const toNumberSafe = (v) => {
    const n = Number(String(v).replace(/,/g, "").trim());
    return Number.isFinite(n) ? n : NaN;
  };

  // compute final values, but don't auto-resolve conflicts here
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

  // UI helpers: show toasts when user enters conflicting values
  const onManualAmountChange = (val) => {
    setManualAnyAmount(val);
    if (val && (amountTop || dropdownPurpose)) {
      toast.warning(
        "Manual amount entered. Manual amount takes precedence — please clear the other fields if you meant to use the selected option."
      );
    }
  };

  const onAmountTopChange = (val) => {
    setAmountTop(val);
    if (val && manualAnyAmount) {
      toast(
        "You have a manual amount entered. Clear manual amount to use this value, or keep manual amount to use that instead."
      );
    }
  };

  const onDropdownChange = (val) => {
    setDropdownPurpose(val);
    if (val && manualAnyAmount) {
      toast(
        "You have a manual amount entered. Clear manual amount to use the selected dropdown amount, or keep manual amount to use that instead."
      );
    }
  };


  const handleDonate2 = async () => {
    toast.error("🚫 Donation will start soon!");
  }

  // Donate handler (create order -> open Razorpay -> verify)
  const handleDonate = async () => {
    const { purpose, amount, hasManual, hasOtherAmount } = computeFinalPurposeAndAmount();

    // If both manual and some other amount present => block and instruct user
    if (hasManual && hasOtherAmount) {
      toast.error(
        "Both a manual amount and another amount (top input or dropdown) are filled. Please clear one field to proceed. If you want manual amount to be used, clear the other fields."
      );
      return;
    }

    // Validations
    if (!purpose || purpose.trim().length === 0) {
      return toast.error("Purpose is required. Choose from dropdown or enter a purpose.");
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      return toast.error("Please enter a valid donation amount (>= ₹1).");
    }
    if (!donorName || donorName.trim().length < 2) {
      return toast.error("Please enter donor name (at least 2 characters).");
    }
    if (!donorEmail || !isValidEmail(donorEmail)) {
      return toast.error("Please enter a valid email address.");
    }
    if (!donorPhone || !isValidPhone(donorPhone)) {
      return toast.error("Please enter a valid 10-digit mobile number.");
    }

    try {
      showLoader();

      const payload = { want80G, wantVisit, wantUpdates,
        amount,
        donorName: donorName.trim(),
        donorEmail: donorEmail.trim(),
        donorPhone: donorPhone.trim(),
        purpose: purpose.trim(),
      };

      const createRes = await api.post("/donate/create-order", payload);
      const createData = createRes.data || {};

      const orderId = createData.orderId || createData.order_id || createData.orderId;
      const keyId = createData.keyId || createData.key_id || createData.keyId;
      const donationId = createData.donationId || createData.donation_id || createData.donationId;

      if (!orderId || !keyId || !donationId) {
        throw new Error("Invalid response from server when creating order.");
      }

      const ok = await loadRazorpayScript();
      if (!ok) throw new Error("Failed to load Razorpay SDK. Check network.");

      hideLoader();
      const options = {
        key: keyId,
        amount: Math.round(amount * 100),
        currency: "INR",
        name: "Old Age Home Support",
        description: purpose,
        order_id: orderId,
        notes: {
          donationId,
          want80G: !!want80G,
          wantVisit: !!wantVisit,
          wantUpdates: !!wantUpdates,
        },
        prefill: {
          name: donorName,
          email: donorEmail,
          contact: donorPhone,
        },
        handler: async function (response) {
          try {
            showLoader();
            await api.post("/donate/verify", {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              donationId,
            });

            toast.success("🎉 Donation successful");
            // reset form
            setManualAnyAmount("");
            setManualPurposeAny("");
            setAmountTop("");
            setDropdownPurpose("");
            setDonorName("");
            setDonorEmail("");
            setDonorPhone("");
            setWant80G(false);
            setWantVisit(false);
            setWantUpdates(false);
          } catch (err) {
            console.error("Verification error:", err);
            toast.error("Payment succeeded but verification failed on server. Contact support.");
          }
          finally { hideLoader(); }
        },
        theme: { color: "#1F6B3F" },
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", function (response) {
        console.error("Razorpay payment failed", response);
        toast.error("Payment failed. Please try again or contact support.");
      });

      rzp.open();
    } catch (err) {
      console.error("Donation flow error:", err);
      toast.error(err.response?.data?.error || err.message || "Something went wrong. Try again.");
    } finally {
      hideLoader();
    }
  };

  const isDonateDisabled = () => {

    return false;
  };

  return (
    <section className="w-full bg-paper py-16 md:py-24 px-4 sm:px-6 lg:px-16">
      <div className="mx-auto max-w-[1440px]">
        {/* Top Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {stats.map((item, index) => (
            <div
              key={index}
              className="flex flex-col min-w-0"
            >
              <div className="aspect-[4/3] w-full bg-paper-3 overflow-hidden">
                <img src={item.img} alt={item.text} className="w-full h-full object-cover" />
              </div>
              <div className="mt-3 border-t border-rule pt-3 text-left text-lg font-bold text-ink">
                {item.text}
              </div>
            </div>
          ))}
        </div>

        {/* Other Expenses */}
        <h2 className=" mb-8 text-left text-3xl md:text-4xl font-extrabold text-ink">
          {t("eyeStats.otherExpensesTitle")}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {otherExpenses.map((item, index) => (
            <div
              key={index}
              className="flex flex-col min-w-0"
            >
              <div className="aspect-[4/3] w-full bg-paper-3 overflow-hidden">
                <img src={item.img} alt={item.text} className="w-full h-full object-cover" />
              </div>
              <div className="mt-3 text-left text-base text-ink-2">
                {item.text}
              </div>
            </div>
          ))}
        </div>

        {/* Monthly Requirement */}
        <h2 className=" mb-8 text-left text-3xl md:text-4xl font-extrabold text-ink">{t("eyeStats.reqTitle")}</h2>
        <div className="overflow-x-auto mb-12">
          <table className="w-full max-w-xl border-t border-b border-rule">
            <tbody>
              {monthlyRequirement.map((item, index) => (
                <tr key={index} className="border-b border-rule last:border-b-0">
                  <td className="py-3 pr-4 text-left text-ink-2">{item.name}</td>
                  <td className="py-3 pl-4 text-right text-ink font-bold tabular-nums">{item.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Donation Form */}
        <div className="card p-6 sm:p-8 max-w-3xl text-left mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            {/* Top-left amount (editable) */}
            <input
              type="number"
              step="any"
              value={amountTop}
              onChange={(e) => onAmountTopChange(e.target.value)}
              placeholder={t("donationForm.amountPlaceholder")}
              aria-label={t("donationForm.amountPlaceholder")}
              className="field text-base"
            />

            {/* Dropdown */}
            <div>
              <Select
                aria-label={t("donationForm.selectPurpose")}
                value={dropdownPurpose}
                onChange={(e) => onDropdownChange(e.target.value)}
              >
                <option value="">{t("donationForm.selectPurpose")}</option>
                {dropdownOptions.map(p => <option key={p.key} value={p.key}>{p.label}</option>)}
              </Select>
            </div>
          </div>

          {/* SPECIAL OCCASION - READONLY */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            {/* <input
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
            /> */}
          </div>

          {/* Manual inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              type="number"
              step="any"
              value={manualAnyAmount}
              onChange={(e) => onManualAmountChange(e.target.value)}
              placeholder={t("donationForm.anyAmountPlaceholder")}
              aria-label={t("donationForm.anyAmountPlaceholder")}
              className="field text-base"
            />
            <input
              type="text"
              value={manualPurposeAny}
              onChange={(e) => setManualPurposeAny(e.target.value)}
              placeholder={t("donationForm.purposePlaceholder")}
              aria-label={t("donationForm.purposePlaceholder")}
              className="field text-base"
            />
          </div>

          <h3 className="text-2xl font-extrabold text-ink mb-4">{t("donationForm.donorDetails")}</h3>

          <input
            type="text"
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder={t("donationForm.donorName")}
            aria-label={t("donationForm.donorName")}
            className="field text-base mb-3"
          />
          <input
            type="email"
            value={donorEmail}
            onChange={(e) => setDonorEmail(e.target.value)}
            placeholder={t("donationForm.emailId")}
            aria-label={t("donationForm.emailId")}
            className="field text-base mb-3"
          />

          <input
            type="text"
            value={donorPhone}
            onChange={(e) => setDonorPhone(e.target.value)}
            placeholder={t("donationForm.mobileNumber")}
            aria-label={t("donationForm.mobileNumber")}
            className="field text-base"
          />
        </div>

        <div className="text-left max-w-3xl mb-8">
          <p className="text-ink-2 mb-4">
            {t("donationForm.termsConsentText")}{" "}
            <button
              type="button"
              onClick={() => setShowTerms(true)}
              className="underline underline-offset-4 decoration-1 text-ink hover:text-accent"
            >
              {t("donationForm.termsLink")}
            </button>
          </p>

          <div className="space-y-1 mb-6 text-ink-2">
            <label className="flex items-center gap-3 min-h-11 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 accent-ink"
                checked={want80G}
                onChange={(e) => setWant80G(e.target.checked)}
              />
              <span>{t("donationForm.receive80G")}</span>
            </label>
            <label className="flex items-center gap-3 min-h-11 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 accent-ink"
                checked={wantVisit}
                onChange={(e) => setWantVisit(e.target.checked)}
              />
              <span>{t("oldAgeDonation.visitFacility") || "I would like to visit the Facility"}</span>
            </label>
            <label className="flex items-center gap-3 min-h-11 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 accent-ink"
                checked={wantUpdates}
                onChange={(e) => setWantUpdates(e.target.checked)}
              />
              <span>{t("donationForm.receiveUpdates")}</span>
            </label>
          </div>

          <div>
            <button
              type="button"
              disabled={isDonateDisabled()}
              onClick={handleDonate2}
              className={`min-h-12 px-10 font-bold text-lg ${isDonateDisabled() ? "bg-rule text-muted cursor-not-allowed" : "btn-primary active:translate-y-px"}`}
            >
              {t("donationForm.donateNow")}
            </button>
          </div>
        </div>
      </div>

      {/* Terms Modal */}
      {showTerms && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 bg-ink/60 flex items-center justify-center z-50 p-4">
          <div className="panel max-w-2xl p-8 text-left overflow-y-auto max-h-[80vh]">
            <h2 className="text-3xl font-extrabold text-ink mb-6">{t("donationForm.termsTitle")}</h2>
            <p className="mb-3">{t("donationForm.term1")}</p>
            <p className="mb-3">{t("oldAgeDonation.term2")}</p>
            <p className="mb-3">{t("donationForm.term3")}</p>
            <p className="mb-3">{t("donationForm.term4")}</p>
            <div className="flex justify-end mt-4">
              <button type="button" onClick={() => setShowTerms(false)} className="min-h-11 px-6 btn-secondary">
                {t("donationForm.closeBtn")}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default OldAgeDonate;
