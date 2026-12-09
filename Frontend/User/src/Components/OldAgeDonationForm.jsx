import React, { useState } from "react";
import api from "../api.js";
import toast from "react-hot-toast";
import { useLoader } from "../context/LoaderContext.jsx";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { goToDonationSuccess, goToDonationFailed } from "../utils/donationResult.js";

const OldAgeDonationForm = () => {
    const { t } = useTranslation();
    const [showTerms, setShowTerms] = useState(false);
    const { showLoader, hideLoader } = useLoader();
    const navigate = useNavigate();

    // --- Form state ---
    const [amountTop, setAmountTop] = useState("");
    const [dropdownPurpose, setDropdownPurpose] = useState("");
    const [manualAnyAmount, setManualAnyAmount] = useState("");
    const [manualPurposeAny, setManualPurposeAny] = useState("");
    const [donorName, setDonorName] = useState("");
    const [donorEmail, setDonorEmail] = useState("");
    const [donorPhone, setDonorPhone] = useState("");
    const [sevaDate, setSevaDate] = useState("");
    const [dob] = useState("");

    const [want80G, setWant80G] = useState(false);
    const [wantVisit, setWantVisit] = useState(false);
    const [wantUpdates, setWantUpdates] = useState(false);

    const dropdownAmountMap = {
        "Food Donation": 1500,
        "Medical Support": 5000,
        "Building Maintenance": 10000,
        "Entertainment Support": 2000,
        "Transportation Support": 3000,
        "General Welfare": 1000,
    };

    const dropdownOptions = [
        { key: "Food Donation", label: t("oldAgeDonation.purpose1") },
        { key: "Medical Support", label: t("oldAgeDonation.purpose2") },
        { key: "Building Maintenance", label: t("oldAgeDonation.purpose3") },
        { key: "Entertainment Support", label: t("oldAgeDonation.purpose4") },
        { key: "Transportation Support", label: t("oldAgeDonation.purpose5") },
        { key: "General Welfare", label: t("oldAgeDonation.purpose6") },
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
        }

        const hasManual = !!(manualAnyAmount && String(manualAnyAmount).trim() !== "");
        const hasOtherAmount = !!(
            (amountTop && String(amountTop).trim() !== "") ||
            (dropdownPurpose && String(dropdownPurpose).trim() !== "")
        );

        return { purpose, amount, hasManual, hasOtherAmount };
    };

    const handleDonate = async () => {
        const { purpose, amount, hasManual, hasOtherAmount } = computeFinalPurposeAndAmount();

        if (hasManual && hasOtherAmount) {
            toast.error("Both a manual amount and another amount are filled. Please clear one.");
            return;
        }

        if (!purpose) return toast.error("Purpose is required.");
        if (!Number.isFinite(amount) || amount <= 0) return toast.error("Enter a valid amount (>= ₹1).");
        if (!donorName) return toast.error("Enter donor name.");
        if (!donorEmail || !isValidEmail(donorEmail)) return toast.error("Enter a valid email.");
        if (!donorPhone || !isValidPhone(donorPhone)) return toast.error("Enter a 10-digit mobile number.");
        if (!want80G || !wantVisit || !wantUpdates) return toast.error("Please check all three certificates/updates boxes.");

        try {
            showLoader();
            const payload = {
                amount, donorName, donorEmail, donorPhone, purpose,
                notes: { sevaDate, dob }
            };
            const createRes = await api.post("/donate/create-order", payload);
            const { orderId, keyId, donationId } = createRes.data;

            const ok = await loadRazorpayScript();
            if (!ok) throw new Error("Failed to load Razorpay SDK.");

            hideLoader();
            const options = {
                key: keyId,
                amount: Math.round(amount * 100),
                currency: "INR",
                name: "Shri Ambika Niketan Trust",
                description: purpose,
                order_id: orderId,
                prefill: { name: donorName, email: donorEmail, contact: donorPhone },
                handler: async (response) => {
                    try {
                        showLoader();
                        const { data } = await api.post("/donate/verify", { ...response, donationId });
                        goToDonationSuccess(navigate, data);
                    } catch (err) {
                        goToDonationFailed(navigate, { reason: err.response?.data?.error, paymentId: response.razorpay_payment_id });
                    } finally {
                        hideLoader();
                    }
                },
                theme: { color: "#8D2032" },
            };
            const rzp = new window.Razorpay(options);
            rzp.on("payment.failed", (res) => {
                rzp.close();
                goToDonationFailed(navigate, { reason: res.error?.description });
            });
            rzp.open();
        } catch (err) {
            toast.error(err.response?.data?.error || "Something went wrong.");
        } finally {
            hideLoader();
        }
    };


    return (
        <section id="old-age-donation-form" className="w-full bg-white py-12 px-4 shadow-inner">
            <div className="max-w-3xl mx-auto bg-white p-6 sm:p-10 rounded-3xl border border-[#D9A7A7] shadow-lg">
                {/* Refined Header Design */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl text-[#8D2032] font-bold mb-2 uppercase tracking-tight">
                        {t("donationForm.donateNow")}
                    </h2>
                    <p className="text-[#8D2032] font-medium opacity-100 italic">
                        {t("oldAgeDonation.subtitle")}
                    </p>
                    <div className="w-20 h-1 bg-[#8D2032] mx-auto mt-4 rounded-full opacity-20"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <input
                        type="number"
                        value={amountTop}
                        onChange={(e) => setAmountTop(e.target.value)}
                        placeholder={t("donationForm.amountPlaceholder")}
                        className="p-3 border border-[#D9A7A7] rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#8D2032]/20"
                    />
                    <select
                        className="p-3 border border-[#D9A7A7] rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#8D2032]/20"
                        value={dropdownPurpose}
                        onChange={(e) => setDropdownPurpose(e.target.value)}
                    >
                        <option value="">{t("donationForm.selectPurpose")}</option>
                        {dropdownOptions.map(p => <option key={p.key} value={p.key}>{p.label}</option>)}
                    </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <input
                        type="number"
                        value={manualAnyAmount}
                        onChange={(e) => setManualAnyAmount(e.target.value)}
                        placeholder={t("donationForm.anyAmountPlaceholder")}
                        className="p-3 border border-[#D9A7A7] rounded-xl bg-white outline-none"
                    />
                    <input
                        type="text"
                        value={manualPurposeAny}
                        onChange={(e) => setManualPurposeAny(e.target.value)}
                        placeholder={t("donationForm.purposePlaceholder")}
                        className="p-3 border border-[#D9A7A7] rounded-xl bg-white outline-none"
                    />
                </div>

                <h3 className="font-bold text-[#5A2D34] mb-4 text-lg">{t("donationForm.donorDetails")}</h3>
                <div className="space-y-4 mb-8">
                    <input
                        type="text"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        placeholder={t("donationForm.donorName")}
                        className="w-full p-3 border border-[#D9A7A7] rounded-xl bg-white outline-none"
                    />
                    <input
                        type="email"
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        placeholder={t("donationForm.emailId")}
                        className="w-full p-3 border border-[#D9A7A7] rounded-xl bg-white outline-none"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                            type="text"
                            value={donorPhone}
                            onChange={(e) => setDonorPhone(e.target.value)}
                            placeholder={t("donationForm.mobileNumber")}
                            className="w-full p-3 border border-[#D9A7A7] rounded-xl bg-white outline-none"
                        />
                        <input
                            type="text"
                            value={sevaDate}
                            onChange={(e) => setSevaDate(e.target.value)}
                            placeholder="Seva Date (DD/MM/YYYY)"
                            className="w-full p-3 border border-[#D9A7A7] rounded-xl bg-white outline-none"
                        />
                    </div>
                </div>

                <div className="space-y-3 mb-8 text-[#5A2D34]">
                    {[
                        { state: want80G, set: setWant80G, label: t("donationForm.receive80G") },
                        { state: wantVisit, set: setWantVisit, label: t("oldAgeDonation.visitFacility") || "I would like to visit the Facility" },
                        { state: wantUpdates, set: setWantUpdates, label: t("donationForm.receiveUpdates") }
                    ].map((cb, i) => (
                        <label key={i} className="flex items-center space-x-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={cb.state}
                                onChange={(e) => cb.set(e.target.checked)}
                                className="w-5 h-5 accent-[#8D2032]"
                            />
                            <span className="group-hover:text-[#8D2032] transition-colors">{cb.label}</span>
                        </label>
                    ))}
                </div>

                <p className="text-sm text-gray-600 mb-8 italic">
                    {t("donationForm.termsConsentText")}{" "}
                    <button onClick={() => setShowTerms(true)} className="underline text-[#8D2032]">
                        {t("donationForm.termsLink")}
                    </button>.
                </p>

                <button
                    onClick={handleDonate}
                    className="w-full bg-[#8D2032] hover:bg-[#711928] text-white font-bold py-4 rounded-2xl shadow-lg transition-all transform hover:scale-[1.01]"
                >
                    {t("donationForm.donateNow")}
                </button>
            </div>

            {showTerms && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
                    <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
                        <h2 className="text-2xl font-bold text-[#8D2032] mb-6">{t("donationForm.termsTitle")}</h2>
                        <div className="space-y-4 text-gray-700 max-h-[60vh] overflow-y-auto pr-2">
                            <p>{t("donationForm.term1")}</p>
                            <p>{t("oldAgeDonation.term2")}</p>
                            <p>{t("donationForm.term3")}</p>
                            <p>{t("donationForm.term4")}</p>
                        </div>
                        <button
                            onClick={() => setShowTerms(false)}
                            className="mt-8 w-full bg-[#8D2032] text-white py-3 rounded-xl font-bold transition-opacity hover:opacity-90"
                        >
                            {t("donationForm.closeBtn")}
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default OldAgeDonationForm;
