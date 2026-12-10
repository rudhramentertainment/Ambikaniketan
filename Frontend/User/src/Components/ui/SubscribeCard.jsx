import React from "react";
import { useTranslation } from "react-i18next";
import { Heart, HandHeart } from "lucide-react";
import { FaYoutube } from "react-icons/fa";
import Reveal from "./Reveal";

const CHANNEL = "https://www.youtube.com/@ambikaniketansurat";

// Coral "subscribe" card straddling the top edge of the footer. It points to the trust's YouTube
// channel (sub_confirmation opens YouTube's subscribe prompt): there is no email-newsletter backend.
const SubscribeCard = () => {
  const { t } = useTranslation();

  const photo = (
    <svg viewBox="0 0 400 420" className="h-full w-full" aria-hidden="true">
      <defs>
        {/* noise that changes fast across the stroke and slowly along it = bristle streaks; the displacement drags the swatch edges into them */}
        <filter id="subscribe-brush" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.16" numOctaves="3" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="46" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <mask id="subscribe-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="420">
          {/* one wide paint swatch, tilted like a quick brush stroke */}
          <g transform="rotate(-24 200 210)">
            <rect x="46" y="88" width="308" height="244" rx="26" fill="white" filter="url(#subscribe-brush)" />
          </g>
        </mask>
      </defs>
      <image href="/photos/physio/subscribe-care-800.webp" width="400" height="420" preserveAspectRatio="xMidYMid slice" mask="url(#subscribe-mask)" />
    </svg>
  );

  return (
    <div className="relative bg-[linear-gradient(to_bottom,transparent_50%,var(--color-ink)_50%)] pt-24 md:pt-20">
      <Reveal className="container-site">
        <section aria-labelledby="subscribe-title" className="relative rounded-[28px] bg-brand px-6 pt-4 pb-8 text-white sm:px-10 md:grid md:grid-cols-[0.85fr_1.15fr] md:items-center md:py-16 md:pl-0">
          {/* decorations */}
          <Heart size={26} fill="currentColor" className="absolute top-[18%] left-[5%] hidden rotate-[-18deg] text-white md:block" aria-hidden="true" />
          <Heart size={22} fill="currentColor" className="absolute bottom-[16%] left-[9%] hidden rotate-12 text-white md:block" aria-hidden="true" />
          <Heart size={24} fill="currentColor" className="absolute right-[16%] bottom-[14%] hidden rotate-[20deg] text-white md:block" aria-hidden="true" />
          <HandHeart size={34} className="absolute top-[16%] right-[8%] rotate-12 text-maroon" aria-hidden="true" />

          {/* photo pops out above the card */}
          <div className="relative mx-auto -mt-24 h-64 w-64 sm:h-72 sm:w-72 md:absolute md:-top-24 md:-bottom-2 md:left-[5%] md:mt-0 md:h-auto md:w-[31%] md:max-w-[400px]">
            {photo}
          </div>
          <div className="hidden md:block" aria-hidden="true" />

          <div className="relative mt-6 text-center md:mt-0 md:pr-6 md:text-left">
            <h2 id="subscribe-title" className="text-[1.75rem] leading-tight font-extrabold tracking-tight !text-white sm:text-4xl lg:text-[2.6rem]">
              {t("ui.subscribe.title")}
            </h2>
            <p className="mt-3 text-[19px] leading-snug font-semibold text-white/95">{t("ui.subscribe.text")}</p>
            <div className="mx-auto mt-7 flex max-w-xl items-center gap-3 rounded-2xl bg-white p-2 pl-4 shadow-[0_12px_30px_rgba(0,0,0,0.15)] md:mx-0 md:pl-5">
              <FaYoutube size={24} className="shrink-0 text-[#FF0000]" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate text-left text-[15px] text-muted">@ambikaniketansurat</span>
              <a href={`${CHANNEL}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm shrink-0 rounded-xl px-5 md:h-12 md:px-7">
                {t("ui.subscribe.button")}
              </a>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
};

export default SubscribeCard;
