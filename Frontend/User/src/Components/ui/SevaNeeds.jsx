import React from "react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./SectionHeading";

// "What your donation supports" block for the School / Nursing donation pages. Copy comes from the locales.
const SevaNeeds = ({ stats, expTitle, expenses, requirements }) => {
  const { t } = useTranslation();
  return (
    <section className="section bg-white">
      <div className="container-site">
        <div className="grid gap-5 md:grid-cols-3">
          {stats.map((s) => (
            <figure key={s.text} className="card overflow-hidden">
              <img src={s.img} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="p-5 text-base font-bold text-ink">{s.text}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeading align="left" eyebrow={t("ui.seva.otherExpenses")} title={expTitle} />
            <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {expenses.map((e) => (
                <li key={e.text} className="card overflow-hidden">
                  <img src={e.img} alt="" loading="lazy" className="aspect-square w-full bg-canvas object-cover" />
                  <p className="p-3 text-sm font-semibold text-ink">{e.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="card self-start p-6 sm:p-8">
            <h3 className="text-xl font-extrabold">{t("ui.seva.monthlyNeeds")}</h3>
            <dl className="mt-4 divide-y divide-line">
              {requirements.map((r) => (
                <div key={r.name} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[15px] text-body">{r.name}</dt>
                  <dd className="text-right font-extrabold text-ink">{r.amount}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SevaNeeds;
