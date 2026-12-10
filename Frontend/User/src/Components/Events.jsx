import React, { useEffect, useState } from "react";
import api from "../api";
import { useLoader } from "../context/LoaderContext";
import { useTranslation } from "react-i18next";

const Events = () => {
  const { t } = useTranslation();
  const [events, setEvents] = useState([]);
  const { showLoader, hideLoader } = useLoader();

  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const fetchEvents = async () => {
      showLoader();
      try {
        const res = await api.get("/event");
        if (res.data && res.data.success) {
          const sortedEvents = [...res.data.data].sort((a, b) => {
            const dateA = new Date(a.date || a.createdAt);
            const dateB = new Date(b.date || b.createdAt);
            return dateB - dateA;
          });
          setEvents(sortedEvents);
        }
      } catch (err) {
        console.error("Error fetching events:", err);
      } finally {
        hideLoader();
      }
    };

    fetchEvents();
  }, []);

  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <h2 className=" mb-10 md:mb-12 text-3xl md:text-4xl font-extrabold text-ink">
          {t("events.title")}
        </h2>

        {events.length > 0 ? (
          /* Dated rows: the day large, the title, the photograph */
          <ol className="border-t border-rule">
            {events.map((event, idx) => {
              const d = new Date(event.date || event.createdAt);
              return (
                <li
                  key={event._id || idx}
                  className="grid gap-4 md:gap-8 py-8 border-b border-rule md:grid-cols-[10rem_minmax(0,1fr)_minmax(0,22rem)] items-start"
                >
                  <time dateTime={isNaN(d) ? undefined : d.toISOString()} className="text-ink">
                    <span className="block font-display text-5xl md:text-6xl font-extrabold leading-none tabular-nums">
                      {d.getDate()}
                    </span>
                    <span className="mt-2 block text-sm text-muted">
                      {d.toLocaleDateString(undefined, { month: "long", year: "numeric" })}
                    </span>
                  </time>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-ink leading-tight">
                    {event.title}
                  </h3>
                  <div className="aspect-[3/2] w-full overflow-hidden rounded-2xl bg-paper-3">
                    <img
                      src={`${BASE_URL}${event.imageUrl}`}
                      alt={event.title || "Event"}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="border-t border-b border-rule py-10 text-lg text-muted">
            {t("events.noEvents")}
          </p>
        )}
      </div>
    </section>
  );
};

export default Events;
