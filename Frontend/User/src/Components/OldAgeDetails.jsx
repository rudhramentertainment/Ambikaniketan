// OldAgeDonate.jsx
import React, { useState } from "react";
import api from "../api.js";
import toast from "react-hot-toast";

/**
 * OldAgeDonate (updated)
 * - Prevents ambiguous submission when both manual and dropdown/top amounts are present.
 * - Shows helpful toasts and requires the user to clear the unwanted value.
 */

const OldAgeDonate = () => {
  const [showTerms, setShowTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  // --- Static UI data (old-age content) ---
  const stats = [
    { img: "/Vriddhashram/veiddhashram71.jpg", text: "We have 50 Senior Citizens" },
    { img: "/Vriddhashram/builing-maintenance.png", text: "We Spend 2,50,000/Month On Maintenance" },
    { img: "/Vriddhashram/medical-expenses.png", text: "30,000/Month Medical Expenses" },
  ];

  const otherExpenses = [
   
    { img: "/Vriddhashram/house-keeping.png", text: "House Keeping" },
    { img: "/Vriddhashram/veiddhashram68.jpg", text: "Entertainment" },
    { img: "/Vriddhashram/transportation.png", text: "Transportation" },
  ];

  const monthlyRequirement = [
    { name: "Food (kg)", amount: "8,500 kg" },
    { name: "Bedsheets", amount: "250 pcs" },
    { name: "Medicines", amount: "Monthly supply" },
    { name: "Utilities", amount: "Electricity, Water" },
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
        "You have a manual amount entered. Clear manual amount to use this value, or keep manual amount to use that instead.",
        { icon: "⚠️" }
      );
    }
  };

  const onDropdownChange = (val) => {
    setDropdownPurpose(val);
    if (val && manualAnyAmount) {
      toast(
        "You have a manual amount entered. Clear manual amount to use the selected dropdown amount, or keep manual amount to use that instead.",
        { icon: "⚠️" }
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
    if (!want80G || !wantVisit || !wantUpdates) {
      return toast.error("Please check all three checkboxes (80G, Visit, Updates) to proceed.");
    }

    try {
      setLoading(true);

      const payload = {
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
        },
        theme: { color: "#8D2032" },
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
      setLoading(false);
    }
  };

  const isDonateDisabled = () => {
    if (loading) return true;
    if (!want80G || !wantVisit || !wantUpdates) return true;
    return false;
  };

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
        {/* Top Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-md shadow-lg flex flex-col overflow-hidden"
            >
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
          We have other expenses also
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {otherExpenses.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-md shadow-lg flex flex-col overflow-hidden"
            >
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
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-6 text-white">Monthly Requirement</h2>
        <div className="overflow-x-auto mb-12">
          <table className="w-full max-w-md mx-auto bg-white border border-gray-300">
            <tbody>
              {monthlyRequirement.map((item, index) => (
                <tr key={index} className="border-b border-gray-300">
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
            {/* Top-left amount (editable) */}
            <input
              type="number"
              step="any"
              value={amountTop}
              onChange={(e) => onAmountTopChange(e.target.value)}
              placeholder="1500/-"
              className="p-2 border border-gray-300 w-full"
            />

            {/* Dropdown */}
            <div className="flex items-center border border-gray-300">
              <select
                className="p-2 w-full outline-none bg-transparent"
                value={dropdownPurpose}
                onChange={(e) => onDropdownChange(e.target.value)}
              >
                <option value="">Select Purpose</option>
                <option>Food Donation</option>
                <option>Medical Support</option>
                <option>Building Maintenance</option>
                <option>Entertainment Support</option>
                <option>Transportation Support</option>
              </select>
              <span className="px-3 text-gray-600">▼</span>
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
              placeholder="Any amount of your choice"
              className="p-2 border border-gray-300 w-full"
            />
            <input
              type="text"
              value={manualPurposeAny}
              onChange={(e) => setManualPurposeAny(e.target.value)}
              placeholder="Purpose / Note (Optional)"
              className="p-2 border border-gray-300 w-full"
            />
          </div>

          <h3 className="font-medium mb-2">Personal Details</h3>

          <input
            type="text"
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder="Donor Name"
            className="p-2 border border-gray-300 w-full mb-3"
          />
          <input
            type="email"
            value={donorEmail}
            onChange={(e) => setDonorEmail(e.target.value)}
            placeholder="Email ID"
            className="p-2 border border-gray-300 w-full mb-3"
          />

          <input
            type="text"
            value={donorPhone}
            onChange={(e) => setDonorPhone(e.target.value)}
            placeholder="Mob."
            className="p-2 border border-gray-300 w-full"
          />
        </div>

        {/* Consent + Checkboxes + Donate Button */}
        <div className="bg-transparent text-left max-w-3xl mx-auto mb-8">
          <p className="text-white mb-4">
            By continuing, you are agreeing to{" "}
            <button
              type="button"
              onClick={() => setShowTerms(true)}
              className="underline text-blue-200"
            >
              Terms of Use and Privacy Policy
            </button>
          </p>

          <div className="space-y-3 mb-6 text-white">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="w-4 h-4"
                checked={want80G}
                onChange={(e) => setWant80G(e.target.checked)}
              />
              <span>I would like to receive 80(G) Certificate</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="w-4 h-4"
                checked={wantVisit}
                onChange={(e) => setWantVisit(e.target.checked)}
              />
              <span>I would like to visit the Facility</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="w-4 h-4"
                checked={wantUpdates}
                onChange={(e) => setWantUpdates(e.target.checked)}
              />
              <span>I wish to receive updates from the Trust</span>
            </label>
          </div>

          <div className="text-center">
            <button
              disabled={isDonateDisabled()}
              onClick={handleDonate2}
              className={`px-8 py-3 rounded-md shadow transition ${
                isDonateDisabled()
                  ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                  : "bg-[#8D2032] text-white"
              }`}
            >
              {loading ? "Processing..." : "Donate Now"}
            </button>
          </div>
        </div>
      </div>

      {/* Terms Modal */}
      {showTerms && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white rounded-md max-w-2xl p-6 text-left overflow-y-auto max-h-[80vh] shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Terms & Conditions</h2>
            <p className="mb-3">1. All donations are non-refundable.</p>
            <p className="mb-3">2. Donations are used for welfare and maintenance of senior citizens (food, shelter, medical).</p>
            <p className="mb-3">3. Donors must provide correct details for receipt and communication.</p>
            <p className="mb-3">4. Tax exemption under 80(G) is subject to government approval.</p>
            <p className="mb-3">5. Trust reserves the right to update terms at any time.</p>
            <div className="flex justify-end mt-4">
              <button onClick={() => setShowTerms(false)} className="bg-red-600 text-white px-4 py-2 rounded-md">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default OldAgeDonate;
