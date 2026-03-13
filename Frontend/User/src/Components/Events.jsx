import React, { useEffect, useState } from "react";
import api from "../api";
import { useLoader } from "../context/LoaderContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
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
    <section className="relative py-20 md:py-28 bg-[#fdfaf7] overflow-hidden">
      {/* Subtle Architectural Background Decoration */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="temple-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M50 0 L100 50 L50 100 L0 50 Z" fill="none" stroke="#8D2032" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#temple-pattern)" />
        </svg>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        {/* Title with decorative line */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-[#8D2032] uppercase tracking-[0.2em] mb-4">
            {t("events.title")}
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-[2px] w-12 bg-[#8D2032]/20" />
            <div className="h-2 w-2 rounded-full bg-[#8D2032]" />
            <div className="h-[2px] w-12 bg-[#8D2032]/20" />
          </div>
        </div>

        {events.length > 0 ? (
          <div className="relative w-full max-w-7xl mx-auto">
            <Swiper
              modules={[Autoplay, Pagination]}
              centeredSlides={true}
              loop={events.length > 1}
              grabCursor={true}
              speed={1000}
              slidesPerView={1.2}
              spaceBetween={40}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                el: ".events-pagination",
              }}
              breakpoints={{
                640: { slidesPerView: 1.3, spaceBetween: 50 },
                1024: { slidesPerView: 1.5, spaceBetween: 70 },
              }}
              className="events-swiper !pb-20"
            >
              {events.map((event, idx) => (
                <SwiperSlide key={event._id || idx} className="events-slide">
                  <div className="group relative">
                    {/* Unique Ornamental Border Container */}
                    <div className="relative p-2 sm:p-4 bg-white shadow-2xl rounded-[40px] border border-gray-100 transition-all duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(141,32,50,0.2)]">

                      {/* Inner Frame */}
                      <div className="relative overflow-hidden rounded-[32px] aspect-[16/10] border-2 border-[#8D2032]/5">
                        <img
                          src={`${BASE_URL}${event.imageUrl}`}
                          alt={event.title || "Event"}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />

                        {/* Glassmorphic Overlay for Title & Date */}
                        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                          <div className="backdrop-blur-md bg-white/10 border border-white/20 p-4 sm:p-6 rounded-2xl">
                            <h4 className="text-white font-black text-xl sm:text-2xl mb-1 tracking-tight">
                              {event.title}
                            </h4>
                            <p className="text-white/80 font-bold uppercase text-[10px] sm:text-xs tracking-[0.2em]">
                              {new Date(event.date || event.createdAt).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* External Ornamental Corner Accents */}
                      <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-[#8D2032] rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-[#8D2032] rounded-br-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Premium Pagination */}
            <div className="events-pagination flex justify-center mt-10 space-x-3"></div>
          </div>
        ) : (
          <p className="text-center text-gray-400 font-bold uppercase tracking-widest py-20">
            {t("events.noEvents")}
          </p>
        )}
      </div>

      <style>{`
        .events-swiper {
          overflow: visible !important;
        }

        .events-slide {
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
          transform: scale(0.85);
          filter: blur(2px) grayscale(0.5);
          opacity: 0.3;
        }

        .events-slide.swiper-slide-active {
          transform: scale(1);
          filter: blur(0) grayscale(0);
          opacity: 1;
        }

        .events-pagination .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background-color: #d1d5db;
          opacity: 1;
          transition: all 0.4s ease;
          border-radius: 4px;
        }

        .events-pagination .swiper-pagination-bullet-active {
          background-color: #8D2032;
          width: 32px;
        }

        @media (max-width: 768px) {
          .events-slide {
            transform: scale(0.8);
            opacity: 0.2;
          }
           .events-slide.swiper-slide-active {
            transform: scale(0.95);
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
};

export default Events;
