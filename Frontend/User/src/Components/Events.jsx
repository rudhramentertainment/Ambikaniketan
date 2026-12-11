import React, { useEffect, useState } from "react";
import api from "../api";
import { useTranslation } from "react-i18next";
import { CalendarDays } from "lucide-react";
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

  const fmt = (d) => new Date(d).toLocaleDateString(`${(i18n.resolvedLanguage || i18n.language || "en").slice(0, 2)}-IN`, { year: "numeric", month: "long", day: "numeric" });

  // No empty state on the homepage: the section appears only when there are events.
  if (!loaded || events.length === 0) return null;

  return (
    <section className="section bg-white" aria-labelledby="events-title">
      <div className="container-site">
        <SectionHeading eyebrow={t("ui.eventsEyebrow")} title={<span id="events-title">{t("events.title")}</span>} />

        {(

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
                  {event.description && <p className="mt-2 line-clamp-3 text-base leading-relaxed text-muted">{event.description}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Events;
