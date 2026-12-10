import React, { useState } from "react"; // JSX here compiles to React.createElement (no React plugin in vite.config.js)
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import api from "../api.js";

const DonationSuccess = () => {
  const { t } = useTranslation();
  // No state when the donor reloads or arrives from a gateway redirect: show the generic message.
  const { receiptToken, donorName, amount, purpose, paymentId } = useLocation().state || {};
  const [downloading, setDownloading] = useState(false);

  const downloadReceipt = async () => {
    if (!receiptToken) return toast(t("donationResult.receiptNoToken"), { icon: "📧" });
    setDownloading(true);
    try {
      const { data } = await api.get(`/donate/receipt/${receiptToken}`, { responseType: "blob" });
      const url = URL.createObjectURL(new Blob([data], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = `receipt_${paymentId || receiptToken}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      toast.error(t(err.response?.status === 410 ? "donationResult.receiptExpired" : "donationResult.receiptError"));
    } finally {
      setDownloading(false);
    }
  };
  const details = [
    [t("donationResult.name"), donorName],
    [t("donationResult.amount"), amount && `₹${amount.toLocaleString("en-IN")}`],
    [t("donationResult.purpose"), purpose],
    [t("donationResult.paymentId"), paymentId],
  ].filter(([, value]) => value);

  return (
    <>
      <Header />
      <main className="bg-canvas px-4 py-16 md:py-24">
        <div className="card mx-auto max-w-xl p-8 text-center md:p-12">
          <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-blush">
            <svg className="h-10 w-10 text-maroon" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight md:text-4xl">{t("donationResult.successTitle")}</h1>
          <p className="text-body mb-8">{t("donationResult.successDesc")}</p>

          {details.length > 0 && (
            <dl className="text-left bg-canvas rounded-2xl p-5 mb-8 space-y-2">
              {details.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-semibold text-ink text-right break-all">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={downloadReceipt}
              disabled={downloading}
              className="btn btn-primary disabled:cursor-wait"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v12m0 0l-5-5m5 5l5-5M4 20h16" />
              </svg>
              {downloading ? t("donationResult.downloading") : t("donationResult.downloadReceipt")}
            </button>
            <Link to="/" className="btn btn-outline">
              {t("donationResult.home")}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default DonationSuccess;
