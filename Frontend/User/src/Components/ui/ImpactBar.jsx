import React from "react";
import { useTranslation } from "react-i18next";
import { Users, Eye, HeartPulse, Milk } from "lucide-react";
import { STATS } from "./ImpactStats";

const ICONS = { elders: Users, eyePatients: Eye, surgeries: HeartPulse, cows: Milk };
const BAR_STATS = STATS.filter((s) => ICONS[s.key]);

// Light proof strip under the Seva section: the four seva figures, once on the page.
const ImpactBar = () => {
  const { t } = useTranslation();
  return (
    <section aria-label={t("ui.impactEyebrow")} className="border-y border-line bg-white">
      <dl className="container-site grid grid-cols-2 gap-x-4 gap-y-8 py-10 lg:grid-cols-4 lg:gap-0 lg:py-12">
        {BAR_STATS.map((s, i) => {
          const Icon = ICONS[s.key];
          return (
            <div key={s.key} className={`flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4 lg:px-8 ${i ? "lg:border-l lg:border-line" : "lg:pl-0"}`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-brand-dark lg:h-14 lg:w-14">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div className="flex min-w-0 flex-col-reverse">
                <dt className="mt-1 text-sm leading-snug text-muted">{t(`ui.impact.${s.key}`)}</dt>
                <dd className="text-[1.75rem] leading-none font-extrabold tracking-tight text-ink tabular-nums lg:text-[2rem]">
                  {s.value.toLocaleString("en-IN")}{s.suffix}
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
    </section>
  );
};

export default ImpactBar;
