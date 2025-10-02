import React, { useEffect, useState } from "react";
import api from "../api";

const Events = () => {
  const [events, setEvents] = useState([]);

  const BASE_URL = import.meta.env.VITE_API_BASE_URL;
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await api.get("/event");
        if (res.data && res.data.success) {
          setEvents(res.data.data);
        }
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };

    fetchEvents();
  }, []);

  return (
    <section
      className="relative py-16 text-white"
      style={{
        backgroundColor: "#f97316",
        backgroundImage: `url('/orange bg texture.png')`,
        backgroundRepeat: "repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 underline underline-offset-4">
          Upcoming Events
        </h2>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {events.length > 0 ? (
            events.map((event, idx) => (
              <div
                key={event._id || idx}
                className="bg-white text-gray-800 shadow-lg rounded-md flex flex-col text-center w-full h-full overflow-hidden"
              >
                {/* Event Image with aspect ratio */}
                <div className="w-full aspect-[16/9]">
                  <img
                    src={`${BASE_URL}${event.imageUrl}`}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Event Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <h3 className="text-lg font-semibold text-[#8D2032] mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm md:text-base leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center col-span-3 text-white">
              No upcoming events available
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Events;
