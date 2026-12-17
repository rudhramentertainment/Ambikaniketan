import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

// One donation call on the homepage; the full form lives on /donation and opens with the amount typed here.
// The photo is hero/school with the soft focus, dark film grade and grain baked into the file,
// so it looks the same in every browser and costs nothing to scroll.
const DonateBand = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    navigate("/donation", { state: { amount: new FormData(e.currentTarget).get("amount") } });
  };

  return (
    // No padding of its own: the grey sections around it already space it. Events (white) is the exception.
    <section className="bg-canvas has-[+[aria-labelledby=events-title]]:pb-16 md:has-[+[aria-labelledby=events-title]]:pb-24" aria-labelledby="donate-title">
      <Reveal className="container-site">
        <div className="relative isolate flex flex-col overflow-hidden rounded-[24px] bg-[#1a0f0d] p-5 pt-[15.625rem] text-white sm:p-8 sm:pt-[16.875rem] lg:min-h-[27.5rem] lg:justify-between lg:p-10">
          <img src="/photos/donate-band.webp" alt="" loading="lazy" className="absolute inset-x-0 top-0 -z-10 h-[25rem] w-full object-cover object-[67%_0] sm:h-[26.875rem] lg:h-full lg:object-[50%_22%]" />
          {/* dark behind the text only: from below on phones, from the left and below on desktop */}
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent_170px,rgb(26_15_13/0.75)_270px,#1a0f0d_380px)] lg:bg-[linear-gradient(to_top,rgb(26_15_13/0.8),transparent_45%),linear-gradient(to_right,rgb(26_15_13/0.8),rgb(26_15_13/0.55)_35%,transparent_60%)]" />

          <div>
            <h2 id="donate-title" className="max-w-[9em] text-4xl font-extrabold leading-[1.1] tracking-tight !text-white md:text-5xl lg:text-6xl">{t("helpUs.heading")}</h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-white/90">{t("ui.donateBandText")}</p>
          </div>

          <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-end">
            <p className="order-last text-center text-sm text-balance text-white sm:order-none sm:w-full sm:text-right">
              <ShieldCheck size={18} className="mr-1 inline align-text-bottom" aria-hidden="true" /> {t("helpUs.securePayment")}
            </p>
            <label className="flex h-14 items-center sm:flex-1 gap-3 rounded-xl border border-white/60 bg-black/25 px-5 text-lg focus-within:border-white focus-within:ring-4 focus-within:ring-white/20">
              <span aria-hidden="true">₹</span>
              <input name="amount" type="number" min="1" inputMode="numeric" aria-label={t("ui.donateAmount")} placeholder={t("ui.donateAmount")} className="h-full w-full min-w-0 bg-transparent text-white outline-none placeholder:text-white/85" />
            </label>
            <button type="submit" className="btn btn-primary btn-lg">
              {t("ui.donateNow")} <ArrowRight size={20} aria-hidden="true" />
            </button>
          </form>
        </div>
      </Reveal>
    </section>
  );
};

export default DonateBand;
