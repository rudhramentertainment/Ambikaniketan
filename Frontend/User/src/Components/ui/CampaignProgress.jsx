import React from "react";
import { useTranslation } from "react-i18next";
import { Target, IndianRupee, Users } from "lucide-react";
import { SEVA_CAMPAIGNS, showCampaign, shortINR, percent } from "../../config/sevaCampaigns";

// Progress bar + goal / raised / donors for one seva (id as in SEVA_CAMPAIGNS).
// Renders nothing when there are no figures, or only sample figures in a production build.
const CampaignProgress = ({ id, title, className = "" }) => {
  const { t } = useTranslation();
  const c = SEVA_CAMPAIGNS[id];
  if (!showCampaign(c)) return null;
  const pct = percent(c);
  const stats = [
    { label: t("ui.campaign.goal"), value: shortINR(c.goal), Icon: Target },
    { label: t("ui.campaign.raised"), value: shortINR(c.raised), Icon: IndianRupee },
    { label: t("ui.campaign.donors"), value: c.donors.toLocaleString("en-IN"), Icon: Users },
  ];

  return (
    <div className={className}>
      <div className="pr-2" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${title}: ${pct}% ${t("ui.campaign.progress")}`}>
        <div className="relative h-3 rounded-full bg-canvas">
          <div className="h-full rounded-full bg-gradient-to-r from-brand/80 to-brand" style={{ width: `${pct}%` }} />
          <span
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md bg-brand px-2 py-0.5 text-sm font-bold text-white"
            style={{ left: `clamp(24px, ${pct}%, calc(100% - 24px))` }}
          >
            {pct}%
          </span>
        </div>
      </div>
      {/* icons only when each stat has room (container query on the stats row) */}
      <dl className="@container mt-5 grid grid-cols-3 divide-x divide-line">
        {stats.map(({ label, value, Icon }) => (
          <div key={label} className="flex items-center gap-2 px-2 first:pl-0 last:pr-0">
            <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-lg bg-blush text-brand-dark @min-[21rem]:grid">
              <Icon size={16} aria-hidden="true" />
            </span>
            <div className="flex min-w-0 flex-col-reverse">
              <dt className="truncate text-[13px] text-muted">{label}</dt>
              <dd className="text-[15px] font-extrabold text-ink tabular-nums">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default CampaignProgress;
