import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { useTranslation } from "react-i18next";
import { CalendarDays, Radio } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const Events = () => {
  const { t, i18n } = useTranslation();
  const [events, setEvents] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    // Section-level skeleton instead of the full-screen loader: it no longer blocks the whole home page.
    api
      .get("/event")
      .then((res) => {
        if (res.data?.success) {
          const sorted = [...res.data.data].sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt));
          setEvents(sorted);
        }
      })
      .catch((err) => console.error("Error fetching events:", err))
      .finally(() => setLoaded(true));
  }, []);

  const fmt = (d) => new Date(d).toLocaleDateString(i18n.language === "en" ? "en-IN" : `${i18n.language}-IN`, { year: "numeric", month: "long", day: "numeric" });

  return (
    <section className="section bg-white" aria-labelledby="events-title">
      <div className="container-site">
        <SectionHeading eyebrow={t("ui.eventsEyebrow")} title={<span id="events-title">{t("events.title")}</span>} />

        {!loaded ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="card h-80 animate-pulse bg-canvas" />
            ))}
          </div>
        ) : events.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event, idx) => (
              <Reveal as="article" key={event._id || idx} delay={(idx % 3) * 0.08} className="card card-hover group overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden bg-line">
                  <img src={`${BASE_URL}${event.imageUrl}`} alt={event.title || ""} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <p className="chip">
                    <CalendarDays size={14} aria-hidden="true" />
                    <time dateTime={event.date || event.createdAt}>{fmt(event.date || event.createdAt)}</time>
                  </p>
                  <h3 className="mt-3 text-lg font-extrabold tracking-tight">{event.title}</h3>
                  {event.description && <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-muted">{event.description}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="card mx-auto mt-12 flex max-w-2xl flex-col items-center gap-4 p-8 text-center sm:p-10">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-blush text-brand-dark">
              <CalendarDays size={26} aria-hidden="true" />
            </span>
            <p className="text-lg font-bold text-ink">{t("events.noEvents")}</p>
            <Link to="/live" className="btn btn-outline btn-sm">
              <Radio size={16} className="text-brand" aria-hidden="true" /> {t("ui.liveDarshan")}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Events;
