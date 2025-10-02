import React, { useState } from "react";
import api from "../api.js";
import toast from "react-hot-toast";

const NursingDetails = () => {
  const [showTerms, setShowTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  // --- Nursing College Static Data ---
  const stats = [
    { img: "/Nursing/nursing01.jpg", text: "We have 150+ Nursing Students" },
    { img: "/Nursing/nursing02.jpg", text: "Modern Lab & Classroom Facility" },
    { img: "/Nursing/nursing03.jpg", text: "Skilled Faculty and Practical Training" },
  ];

  const otherExpenses = [
    { img: "/Nursing/nursing04.jpg", text: "Library & Books" },
    { img: "/Nursing/nursing05.jpg", text: "Hostel Facility" },
    { img: "/Nursing/nursing06.jpg", text: "Lab Equipment Maintenance" },
    { img: "/Nursing/nursing07.jpg", text: "Scholarships & Fee Support" },
  ];

  const monthlyRequirement = [
    { name: "Books & Study Material", amount: "₹50,000/month" },
    { name: "Hostel Food & Utilities", amount: "₹80,000/month" },
    { name: "Lab Equipment", amount: "As Required" },
    { name: "Scholarship Support", amount: "Open" },
  ];

  // --- Form state ---
  const [amountTop, setAmountTop] = useState("");
  const [dropdownPurpose, setDropdownPurpose] = useState("");

  const [manualAnyAmount, setManualAnyAmount] = useState("");
  const [manualPurposeAny, setManualPurposeAny] = useState("");

  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");

  const [want80G, setWant80G] = useState(false);
  const [wantVisit, setWantVisit] = useState(false);
  const [wantUpdates, setWantUpdates] = useState(false);

  const dropdownAmountMap = {
    "Sponsor a Student": 20000,
    "Provide Study Material": 5000,
    "Support Hostel Facility": 10000,
    "Lab Equipment Support": 15000,
  };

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
    if (manualAnyAmount) {
      amount = toNumberSafe(manualAnyAmount);
    } else if (amountTop) {
      amount = toNumberSafe(amountTop);
    } else if (dropdownPurpose && dropdownAmountMap[dropdownPurpose]) {
      amount = dropdownAmountMap[dropdownPurpose];
    }

    const hasManual = !!manualAnyAmount;
    const hasOtherAmount = !!(amountTop || dropdownPurpose);

    return { purpose, amount, hasManual, hasOtherAmount };
  };

  const onManualAmountChange = (val) => {
    setManualAnyAmount(val);
    if (val && (amountTop || dropdownPurpose)) {
      toast.warning(
        "Manual amount entered. It takes precedence — clear other fields if you want them to apply."
      );
    }
  };

  const onAmountTopChange = (val) => {
    setAmountTop(val);
    if (val && manualAnyAmount) {
      toast("Manual amount present. Clear it to use this value.", { icon: "⚠️" });
    }
  };

  const onDropdownChange = (val) => {
    setDropdownPurpose(val);
    if (val && manualAnyAmount) {
      toast("Manual amount present. Clear it to use dropdown amount.", { icon: "⚠️" });
    }
  };

  
const handleDonate2 = async () => {
  toast.error("🚫 Donation will start soon!");
} 

  const handleDonate = async () => {
    const { purpose, amount, hasManual, hasOtherAmount } = computeFinalPurposeAndAmount();

    if (hasManual && hasOtherAmount) {
      toast.error(
        "Both manual and other amounts are filled. Please clear one before proceeding."
      );
      return;
    }

    if (!purpose) return toast.error("Purpose is required.");
    if (!Number.isFinite(amount) || amount <= 0)
      return toast.error("Please enter a valid amount.");
    if (!donorName || donorName.length < 2)
      return toast.error("Enter donor name (min 2 characters).");
    if (!isValidEmail(donorEmail))
      return toast.error("Enter valid email address.");
    if (!isValidPhone(donorPhone))
      return toast.error("Enter valid 10-digit mobile number.");
    if (!want80G || !wantVisit || !wantUpdates)
      return toast.error("Please check all three checkboxes before proceeding.");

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
      const data = createRes.data || {};

      if (!data.orderId || !data.keyId || !data.donationId) {
        throw new Error("Invalid response from server when creating order.");
      }

      const ok = await loadRazorpayScript();
      if (!ok) throw new Error("Failed to load Razorpay SDK.");

      const options = {
        key: data.keyId,
        amount: Math.round(amount * 100),
        currency: "INR",
        name: "Nursing College Support",
        description: purpose,
        order_id: data.orderId,
        notes: { donationId: data.donationId },
        prefill: { name: donorName, email: donorEmail, contact: donorPhone },
        handler: async (response) => {
          try {
            await api.post("/donate/verify", {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              donationId: data.donationId,
            });
            toast.success("🎉 Donation successful!");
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
            toast.error("Payment verified but failed to update server.");
          }
        },
        theme: { color: "#8D2032" },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", () => toast.error("Payment failed. Try again."));
      rzp.open();
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const isDonateDisabled = () => loading || !want80G || !wantVisit || !wantUpdates;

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
        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {stats.map((item, i) => (
            <div key={i} className="bg-white rounded-md shadow-lg flex flex-col overflow-hidden">
              <div className="aspect-square w-full">
                <img src={item.img} alt={item.text} className="w-full h-full object-cover" />
              </div>
              <div className="bg-red-900 text-white py-3 px-4">{item.text}</div>
            </div>
          ))}
        </div>

        {/* Other Expenses */}
        <h2 className="text-lg md:text-2xl font-semibold mb-8 text-white">
          Additional Facilities & Requirements
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {otherExpenses.map((item, i) => (
            <div key={i} className="bg-white rounded-md shadow-lg flex flex-col overflow-hidden">
              <div className="aspect-square w-full">
                <img src={item.img} alt={item.text} className="w-full h-full object-cover" />
              </div>
              <div className="bg-yellow-600 text-white py-3 px-2">{item.text}</div>
            </div>
          ))}
        </div>

        {/* Monthly Requirement Table */}
        <h2 className="text-lg md:text-2xl font-semibold mb-6 text-white">
          Monthly Requirement
        </h2>
        <div className="overflow-x-auto mb-12">
          <table className="w-full max-w-md mx-auto bg-white border border-gray-300">
            <tbody>
              {monthlyRequirement.map((item, i) => (
                <tr key={i} className="border-b border-gray-300">
                  <td className="py-2 px-4 text-left text-red-700 font-medium">{item.name}</td>
                  <td className="py-2 px-4 text-right">{item.amount}</td>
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
              value={amountTop}
              onChange={(e) => onAmountTopChange(e.target.value)}
              placeholder="Enter Amount"
              className="p-2 border border-gray-300 w-full"
            />
            <div className="flex items-center border border-gray-300">
              <select
                value={dropdownPurpose}
                onChange={(e) => onDropdownChange(e.target.value)}
                className="p-2 w-full outline-none bg-transparent"
              >
                <option value="">Select Purpose</option>
                <option>Sponsor a Student</option>
                <option>Provide Study Material</option>
                <option>Support Hostel Facility</option>
                <option>Lab Equipment Support</option>
              </select>
              <span className="px-3 text-gray-600">▼</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              type="number"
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
            placeholder="Mobile"
            className="p-2 border border-gray-300 w-full"
          />
        </div>

        {/* Checkboxes + Donate Button */}
        <div className="bg-transparent text-left max-w-3xl mx-auto mb-8">
          <p className="text-white mb-4">
            By continuing, you agree to our{" "}
            <button
              type="button"
              onClick={() => setShowTerms(true)}
              className="underline text-blue-200"
            >
              Terms & Privacy Policy
            </button>
          </p>

          <div className="space-y-3 mb-6 text-white">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={want80G}
                onChange={(e) => setWant80G(e.target.checked)}
              />
              <span>I would like to receive 80(G) Certificate</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={wantVisit}
                onChange={(e) => setWantVisit(e.target.checked)}
              />
              <span>I would like to visit the Facility</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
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
            <p className="mb-3">2. Donations are used to support education, infrastructure, and student welfare.</p>
            <p className="mb-3">3. Donors must provide accurate details for receipt generation.</p>
            <p className="mb-3">4. 80(G) exemption is subject to government approval.</p>
            <p className="mb-3">5. Trust reserves the right to update terms anytime.</p>
            <div className="flex justify-end mt-4">
              <button
                onClick={() => setShowTerms(false)}
                className="bg-red-600 text-white px-4 py-2 rounded-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default NursingDetails;
