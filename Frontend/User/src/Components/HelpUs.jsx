import React, { useState } from "react";
import api from "../api";
import toast, { Toaster } from "react-hot-toast";

const HelpUs = () => {
  const [selectedAmount, setSelectedAmount] = useState("");
  const [customAmount, setCustomAmount] = useState("");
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

  const amounts = ["1", "200", "500", "1000", "2000", "5000"];

  const handleDonate = () => {

     // ❌ Stop donation process
  toast.error("🚫 Donation will start soon!");
  return;
    // const finalAmount = customAmount || selectedAmount;
    // if (!finalAmount) {
    //   toast.error("Please select or enter an amount.");
    //   return;
    // }
    // setShowPopup(true);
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
      setDonationId(donationId); // ✅ store donationId for later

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

            // Auto-download receipt immediately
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

  return (
    <section
      className="relative py-12 text-white"
      style={{
        backgroundColor: "#f97316",
        backgroundImage: `url('/donationtexture.png')`,
        backgroundRepeat: "repeat",
        backgroundSize: "cover",
      }}
    >
      {/* ✅ Toast Provider */}
      <Toaster position="top-center" reverseOrder={false} />

      {/* ✅ Full-Screen Loader */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center">
            <div className="animate-spin h-10 w-10 border-4 border-orange-500 border-t-transparent rounded-full"></div>
            <p className="mt-3 text-orange-600 font-semibold">Verifying payment...</p>
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Help Us To Help Others
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-sm md:text-base leading-relaxed">
            <p>
              Your small contribution can bring a big change. Support our cause
              by donating to Shri Ambika Niketan Trust.
            </p>
            <p>
              Every donation goes directly to our service activities. Choose an
              amount or enter your own, and be a part of this journey.
            </p>
          </div>

          <div className="bg-orange-500/90 text-white p-6 rounded-lg shadow-lg border border-white">
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Choose Amount</h3>
              <div className="grid grid-cols-3 gap-3 mb-3">
                {amounts.map((amt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedAmount(amt);
                      setCustomAmount("");
                    }}
                    className={`py-2 rounded font-semibold ${
                      selectedAmount === amt
                        ? "bg-white text-orange-600"
                        : "bg-orange-200 text-orange-800 hover:bg-orange-300"
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>
              <input
                type="number"
                placeholder="Enter custom amount"
                className="w-full px-3 py-2 rounded text-black"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setSelectedAmount("");
                }}
              />
            </div>
            <button
              onClick={handleDonate}
              className="w-full bg-white text-orange-600 font-bold py-3 rounded hover:bg-gray-100"
            >
              Donate
            </button>
          </div>
        </div>
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white text-black p-6 rounded-lg shadow-lg max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Donation Details</h3>
            <p className="mb-4">
              <strong>Amount:</strong> ₹{customAmount || selectedAmount}
            </p>
            <input
              type="text"
              placeholder="Donor Name"
              className="w-full mb-3 px-3 py-2 rounded border"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Email ID"
              className="w-full mb-3 px-3 py-2 rounded border"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Mobile"
              className="w-full mb-3 px-3 py-2 rounded border"
              value={formData.mobile}
              onChange={(e) =>
                setFormData({ ...formData, mobile: e.target.value })
              }
            />
            <div className="flex items-center mt-4">
              <input type="checkbox" id="terms" className="mr-2" />
              <label htmlFor="terms" className="text-sm">
                I agree to the Terms & Conditions
              </label>
            </div>
            <div className="flex justify-end mt-6 gap-3">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                onClick={() => setShowPopup(false)}
              >
                Close
              </button>
              <button
                onClick={handleConfirmAndPay}
                className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700"
              >
                Confirm & Donate
              </button>
            </div>
          </div>
        </div>
      )}

      {paymentSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white text-black p-6 rounded-lg shadow-lg max-w-md w-full text-center">
            <h3 className="text-xl font-bold mb-4">🎉 Thank You for Donating!</h3>
            <p className="mb-4">
              Your payment was successful. A receipt has been emailed to you.
            </p>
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
              className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700"
            >
              📥 Download Receipt Again
            </button>

            <button
              onClick={() => setPaymentSuccess(false)}
              className="ml-3 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default HelpUs;
