import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { ShieldCheck, ReceiptText, HandCoins, HeartHandshake, X, Info } from "lucide-react";
import api from "../api.js";
import { useLoader } from "../context/LoaderContext.jsx";
import { goToDonationSuccess, goToDonationFailed } from "../utils/donationResult.js";
import { TRUST_INFO } from "../config/trustInfo";

// One split-screen donation form for every seva page.
// The request to /donate/create-order is the same as the four copies this replaced:
// { amount, donorName, donorEmail, donorPhone, purpose } (+ notes.sevaDate/dob when withSevaDate).
//
// presets:     [{ key, label, amount }] — `key` is the purpose string sent to the backend (unchanged English keys).
// comingSoon:  online payment not open for this seva yet → the button only shows a toast (School, Nursing).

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

export const validateDonation = ({ purpose, amount, name, email, phone }) => {
  const e = {};
  if (!purpose) e.purpose = "errPurpose";
  if (!Number.isFinite(amount) || amount < 1) e.amount = "errAmount";
  if (name.trim().length < 2) e.name = "errName";
  if (!isValidEmail(email.trim())) e.email = "errEmail";
  if (!isValidPhone(phone)) e.phone = "errPhone";
  return e;
};

const SevaDonationForm = ({
  id,
  title,
  subtitle,
  image,
  presets = [],
  termKey = "donationForm.term2",
  withSevaDate = false,
  checkoutName = "Shri Ambika Niketan Trust",
  comingSoon = false,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoader();
  const formRef = useRef(null);

  const [preset, setPreset] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sevaDate, setSevaDate] = useState("");
  const [wantVisit, setWantVisit] = useState(false);
  const [wantUpdates, setWantUpdates] = useState(false);
  const [errors, setErrors] = useState({});
  const [showTerms, setShowTerms] = useState(false);

  // Old priority kept: a typed purpose wins over the chosen preset.
  const purpose = note.trim() || preset;
  const numericAmount = Number(String(amount).replace(/,/g, "").trim());
  const chosen = presets.find((p) => p.key === preset);

  const pickPreset = (p) => {
    setPreset(p.key);
    setAmount(String(p.amount));
    setErrors((e) => ({ ...e, purpose: undefined, amount: undefined }));
  };

  const clear = (k) => errors[k] && setErrors((e) => ({ ...e, [k]: undefined }));
  const err = (k) => (errors[k] ? t(`ui.form.${errors[k]}`) : null);
  const fieldProps = (k) => ({
    "aria-invalid": errors[k] ? "true" : undefined,
    "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (comingSoon) return toast.error(t("ui.form.comingSoonToast"));

    const found = validateDonation({ purpose, amount: numericAmount, name, email, phone });
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      toast.error(t("ui.form.errFix"));
      formRef.current?.querySelector(`[data-field="${first}"]`)?.focus();
      return;
    }

    try {
      showLoader();
      const payload = {
        amount: numericAmount,
        donorName: name.trim(),
        donorEmail: email.trim(),
        donorPhone: phone,
        purpose,
        // DPDP: the donor's optional choices (backend stores them in Donation.consent with a timestamp)
        wantVisit,
        wantUpdates,
        ...(withSevaDate && { notes: { sevaDate, dob: "" } }),
      };
      const createRes = await api.post("/donate/create-order", payload);
      const { orderId, keyId, donationId } = createRes.data || {};
      if (!orderId || !keyId || !donationId) throw new Error(t("ui.form.orderError"));

      const ok = await loadRazorpayScript();
      if (!ok) throw new Error("Failed to load Razorpay SDK.");

      hideLoader();
      const rzp = new window.Razorpay({
        key: keyId,
        amount: Math.round(numericAmount * 100),
        currency: "INR",
        name: checkoutName,
        description: purpose,
        order_id: orderId,
        prefill: { name: name.trim(), email: email.trim(), contact: phone },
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
        theme: { color: "#F04452" },
      });
      rzp.on("payment.failed", (res) => {
        rzp.close();
        goToDonationFailed(navigate, { reason: res.error?.description });
      });
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || t("ui.form.orderError"));
    } finally {
      hideLoader();
    }
  };

  return (
    <section id={id} className="section scroll-mt-24 bg-canvas" aria-labelledby={`${id}-title`}>
      <div className="container-site">
        <div className="grid overflow-hidden rounded-[24px] bg-white shadow-[var(--shadow-lift)] lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left: photo + reassurance */}
          <div className="relative isolate flex min-h-[320px] flex-col justify-end overflow-hidden bg-ink p-6 text-white sm:p-10">
            {image && <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" loading="lazy" />}
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
            <p className="eyebrow mb-3 !text-brand">{t("ui.donateEyebrow")}</p>
            <h2 id={`${id}-title`} className="text-3xl font-extrabold tracking-tight !text-white md:text-4xl">{title}</h2>
            {subtitle && <p className="mt-3 max-w-md leading-relaxed text-white/75">{subtitle}</p>}
            <ul className="mt-8 space-y-4 text-sm text-white/80">
              <li className="flex gap-3">
                <ShieldCheck size={20} className="shrink-0 text-brand" aria-hidden="true" />
                <span><strong className="text-white">{t("ui.form.secureTitle")}.</strong> {t("ui.form.secureText")}</span>
              </li>
              <li className="flex gap-3">
                <ReceiptText size={20} className="shrink-0 text-brand" aria-hidden="true" />
                <span>{t("ui.form.receiptText")}</span>
              </li>
              <li className="flex gap-3">
                <HandCoins size={20} className="shrink-0 text-brand" aria-hidden="true" />
                <span>{t("ui.form.noExtra")}</span>
              </li>
            </ul>
            <p className="mt-8 border-t border-white/15 pt-5 text-xs text-white/55">
              {t("ui.form.trustDetails")} · {t("footer.regNumber")} {TRUST_INFO.regNumber} · {t("footer.panNumber")} {TRUST_INFO.panNumber}
            </p>
          </div>

          {/* Right: form */}
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="p-6 sm:p-10">
            {comingSoon && (
              <p className="mb-6 flex gap-3 rounded-xl bg-maroon/10 p-4 text-sm font-medium text-ink" role="note">
                <Info size={18} className="mt-0.5 shrink-0 text-maroon" aria-hidden="true" /> {t("ui.form.comingSoon")}
              </p>
            )}

            {presets.length > 0 && (
              <fieldset>
                <legend className="label">{t("ui.form.chooseSeva")}</legend>
                <div className="grid gap-2 sm:grid-cols-2" role="radiogroup">
                  {presets.map((p, i) => {
                    const active = preset === p.key;
                    return (
                      <button
                        key={p.key}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        data-field={i === 0 ? "purpose" : undefined}
                        onClick={() => pickPreset(p)}
                        className={`flex min-h-[64px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${active ? "border-ink bg-ink text-white" : errors.purpose ? "border-brand bg-blush/40" : "border-line bg-white hover:border-ink"}`}
                      >
                        <span className="text-sm leading-snug font-semibold">{p.label}</span>
                        <span className={`shrink-0 text-sm font-extrabold ${active ? "text-brand" : "text-ink"}`}>₹{p.amount.toLocaleString("en-IN")}</span>
                      </button>
                    );
                  })}
                </div>
                {err("purpose") && <p id={`${id}-purpose-err`} className="field-error">{err("purpose")}</p>}
              </fieldset>
            )}

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-amount`} className="label">{t("ui.form.amount")}</label>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-bold text-muted" aria-hidden="true">₹</span>
                  <input
                    id={`${id}-amount`}
                    data-field="amount"
                    type="number"
                    min="1"
                    step="any"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => (setAmount(e.target.value), clear("amount"))}
                    className="field pl-9 font-bold"
                    {...fieldProps("amount")}
                  />
                </div>
                {err("amount") ? <p id={`${id}-amount-err`} className="field-error">{err("amount")}</p> : <p className="mt-1.5 text-xs text-muted">{t("ui.form.amountHint")}</p>}
              </div>
              <div>
                <label htmlFor={`${id}-note`} className="label">
                  {t("ui.form.purposeNote")} {presets.length > 0 && <span className="font-normal text-muted">({t("ui.form.optional")})</span>}
                </label>
                <input id={`${id}-note`} type="text" value={note} onChange={(e) => (setNote(e.target.value), clear("purpose"))} placeholder={chosen?.label || ""} className="field" />
                {presets.length === 0 && err("purpose") && <p id={`${id}-purpose-err`} className="field-error">{err("purpose")}</p>}
              </div>
            </div>

            <h3 className="mt-8 text-base font-extrabold">{t("ui.form.yourDetails")}</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor={`${id}-name`} className="label">{t("ui.form.fullName")}</label>
                <input id={`${id}-name`} data-field="name" type="text" autoComplete="name" value={name} onChange={(e) => (setName(e.target.value), clear("name"))} className="field" {...fieldProps("name")} />
                {err("name") && <p id={`${id}-name-err`} className="field-error">{err("name")}</p>}
              </div>
              <div>
                <label htmlFor={`${id}-email`} className="label">{t("ui.form.email")}</label>
                <input id={`${id}-email`} data-field="email" type="email" autoComplete="email" value={email} onChange={(e) => (setEmail(e.target.value), clear("email"))} className="field" {...fieldProps("email")} />
                {err("email") && <p id={`${id}-email-err`} className="field-error">{err("email")}</p>}
              </div>
              <div>
                <label htmlFor={`${id}-phone`} className="label">{t("ui.form.phone")}</label>
                <input
                  id={`${id}-phone`}
                  data-field="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => (setPhone(e.target.value.replace(/\D/g, "")), clear("phone"))}
                  className="field"
                  {...fieldProps("phone")}
                />
                {err("phone") && <p id={`${id}-phone-err`} className="field-error">{err("phone")}</p>}
              </div>
              {withSevaDate && (
                <div>
                  <label htmlFor={`${id}-date`} className="label">
                    {t("ui.form.sevaDate")} <span className="font-normal text-muted">({t("ui.form.optional")})</span>
                  </label>
                  <input id={`${id}-date`} type="date" value={sevaDate} onChange={(e) => setSevaDate(e.target.value)} className="field" />
                </div>
              )}
            </div>

            {/* DPDP: optional choices, saved with the donation (Donation.consent) */}
            <div className="mt-6 space-y-3">
              {[
                { checked: wantVisit, set: setWantVisit, label: t("donationForm.visitFacility") },
                { checked: wantUpdates, set: setWantUpdates, label: t("donationForm.receiveUpdates") },
              ].map((c) => (
                <label key={c.label} className="flex cursor-pointer items-start gap-3 text-sm text-body">
                  <input type="checkbox" checked={c.checked} onChange={(e) => c.set(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-brand" />
                  <span>{c.label}</span>
                </label>
              ))}
            </div>

            {/* DPDP: why we collect the data, shown before the donor continues */}
            <p className="mt-5 text-sm leading-relaxed text-muted">
              {t("donationForm.termsConsentText")}{" "}
              <button type="button" onClick={() => setShowTerms(true)} className="font-semibold text-brand-dark underline underline-offset-2">
                {t("donationForm.termsLink")}
              </button>
              .
            </p>

            {(purpose || numericAmount > 0) && (
              <div className="mt-6 flex items-center justify-between gap-4 rounded-xl bg-blush px-4 py-3">
                <span className="min-w-0 text-sm text-body">
                  {t("ui.form.payingFor")} <strong className="text-ink">{note.trim() || chosen?.label || "—"}</strong>
                </span>
                <span className="shrink-0 text-xl font-extrabold text-ink">₹{numericAmount > 0 ? numericAmount.toLocaleString("en-IN") : 0}</span>
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-lg mt-6 w-full">
              <HeartHandshake size={20} aria-hidden="true" /> {t("ui.donateNow")}
            </button>
          </form>
        </div>
      </div>

      {showTerms && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4" onClick={() => setShowTerms(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby={`${id}-terms`} className="card w-full max-w-xl p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <h2 id={`${id}-terms`} className="text-xl font-extrabold">{t("donationForm.termsTitle")}</h2>
              <button type="button" onClick={() => setShowTerms(false)} aria-label={t("donationForm.closeBtn")} className="grid h-9 w-9 place-items-center rounded-full bg-canvas" autoFocus>
                <X size={18} />
              </button>
            </div>
            {/* term3 (80G) intentionally not shown: the site makes no tax-exemption claim. */}
            <ol className="mt-5 max-h-[60vh] list-decimal space-y-3 overflow-y-auto pl-5 text-[15px] leading-relaxed text-body">
              {["donationForm.term1", termKey, "donationForm.term4"].map((k) => (
                <li key={k}>{t(k).replace(/^\d+\.\s*/, "")}</li>
              ))}
            </ol>
            <button type="button" onClick={() => setShowTerms(false)} className="btn btn-dark mt-6 w-full">{t("donationForm.closeBtn")}</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default SevaDonationForm;
