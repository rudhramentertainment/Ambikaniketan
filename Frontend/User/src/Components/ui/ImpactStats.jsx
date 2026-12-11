import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

// Every figure below is quoted from the trust's own seva-page copy (locales); do not add invented ones.
export const STATS = [
  { value: 1969, key: "year", plain: true },
  { value: 75, suffix: "+", key: "elders" },
  { value: 10000, suffix: "+", key: "eyePatients" },
  { value: 1000, suffix: "+", key: "surgeries" },
  { value: 140, suffix: "+", key: "cows" },
  { value: 150, suffix: "+", key: "nursing" },
];

const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const CountUp = ({ to, start }) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (reducedMotion()) return setN(to);
    let raf;
    const t0 = performance.now();
    const dur = 1600;
    const tick = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, to]);
  return n.toLocaleString("en-IN");
};

const ImpactStats = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="section bg-ink text-white" aria-labelledby="impact-title">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading align="left" dark eyebrow={t("ui.impactEyebrow")} title={<span id="impact-title">{t("ui.impactTitle")}</span>} />
          <p className="max-w-xs text-sm text-white/50">{t("ui.impactNote")}</p>
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-white/10 lg:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal key={s.key} delay={(i % 3) * 0.08} className="flex flex-col-reverse bg-ink-2 p-6 sm:p-8">
              <dt className="mt-2 text-sm leading-snug text-white/70 sm:text-base">{t(`ui.impact.${s.key}`)}</dt>
              <dd className="text-3xl font-extrabold tracking-tight text-brand tabular-nums sm:text-5xl">
                {s.plain ? s.value : <CountUp to={s.value} start={seen} />}
                {s.suffix}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default ImpactStats;
