import React from "react";
import { useTranslation } from "react-i18next";
import { Target, Eye } from "lucide-react";

// Mission and vision side by side on a dark band (OurPhilosophy renders nothing on its own anymore).
const OurMission = () => {
  const { t } = useTranslation();
  const cards = [
    { Icon: Target, ns: "ourMission" },
    { Icon: Eye, ns: "ourVision" },
  ];
  return (
    <section className="section bg-ink">
      <div className="container-site grid gap-6 lg:grid-cols-2">
        {cards.map(({ Icon, ns }) => (
          <article key={ns} className="rounded-[24px] bg-ink-2 p-8 ring-1 ring-white/10 sm:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-brand/15 text-brand">
              <Icon size={22} aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-2xl font-extrabold !text-white md:text-3xl">{t(`${ns}.title`)}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-white/75">
              <p>{t(`${ns}.p1`)}</p>
              <p>{t(`${ns}.p2`)}</p>
              <p>{t(`${ns}.p3`)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default OurMission;
