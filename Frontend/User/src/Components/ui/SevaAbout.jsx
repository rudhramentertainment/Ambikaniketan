import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HeartHandshake, CheckCircle2 } from "lucide-react";

// Body of a seva page: long-form copy on the left, sticky "at a glance" + donate cards on the right.
// blocks: [{ h: "Heading" } | { html: "<strong>trusted</strong> locale html" } | { text: "plain" }]
// stats:  [{ label, value }] — rows without a value are left out (no data, no row).
const SevaAbout = ({ title, subtitle, blocks, stats = [], donate }) => {
  const { t } = useTranslation();
  const rows = stats.filter((s) => s.value);
  const donateBtn = <><HeartHandshake size={18} aria-hidden="true" /> {t("ui.donateNow")}</>;

  return (
    <section className="section !pt-6 bg-white md:!pt-8">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_22.5rem] lg:gap-16">
        <article>
          <h2 className="h-section">{title}</h2>
          {subtitle && <p className="mt-3 text-lg font-semibold text-maroon">{subtitle}</p>}
          <div className="prose-seva mt-6">
            {blocks.map((b, i) =>
              b.h ? (
                <h3 key={i} className="!mt-10 text-xl font-extrabold">{b.h}</h3>
              ) : b.html ? (
                <p key={i} dangerouslySetInnerHTML={{ __html: b.html }} />
              ) : (
                <p key={i}>{b.text}</p>
              )
            )}
          </div>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {rows.length > 0 && (
            <div className="card p-6">
              <h3 className="text-sm font-bold tracking-[0.14em] text-muted uppercase">{t("ui.seva.atAGlance")}</h3>
              <dl className="mt-4 divide-y divide-line">
                {rows.map((s) => (
                  <div key={s.label} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="flex gap-2 text-sm text-body">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-maroon" aria-hidden="true" />
                      {s.label}
                    </dt>
                    <dd className="shrink-0 text-right text-base font-extrabold text-ink">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          {donate && (
            <div className="rounded-[20px] bg-ink p-6 text-white">
              <h3 className="text-lg font-extrabold !text-white">{t("ui.seva.supportTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{t("ui.seva.supportText")}</p>
              {donate.startsWith("#") ? (
                <a href={donate} className="btn btn-primary mt-5 w-full">{donateBtn}</a>
              ) : (
                <Link to={donate} className="btn btn-primary mt-5 w-full">{donateBtn}</Link>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
};

export default SevaAbout;
