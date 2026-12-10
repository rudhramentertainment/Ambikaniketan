import React, { useEffect, useState } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import api from "../api";
import { useLoader } from "../context/LoaderContext";

const PhysioGallery = () => {
  const [photos, setPhotos] = useState([]);
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const { showLoader, hideLoader } = useLoader();

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        showLoader();
        const res = await api.get("/galleryphoto/Physiotherapy");

        if (res.data && res.data.success && Array.isArray(res.data.data)) {
          setPhotos(res.data.data);
        } else {
          setPhotos([]);
        }
      } catch (err) {
        console.error("Error fetching physiotherapy gallery:", err);
        setPhotos([]);
      } finally {
        hideLoader();
      }
    };

    fetchGallery();
  }, []);

  // ✅ HIDE ENTIRE SECTION IF NO DATA
  if (!photos || photos.length === 0) {
    return null;
  }

  return (
    <section className="bg-paper-2 py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className=" mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink">Physiotherapy Gallery</h2>
          <div className="custom-pagination custom-swiper-pagination !w-auto"></div>
        </div>

        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true, el: ".custom-pagination" }}
          spaceBetween={24}
          className="w-full"
        >
          {photos.map((photo, index) => (
            <SwiperSlide key={photo._id || index}>
              <div className="grid gap-6 lg:gap-10 lg:grid-cols-12 items-start">
                <div className="lg:col-span-8 min-w-0 aspect-[3/2] bg-paper-3 overflow-hidden">
                  <img
                    src={`${BASE_URL}${photo.imageUrl}`}
                    alt={photo.title || `Physiotherapy ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-4 min-w-0">
                  {photo.title && <h3 className="text-2xl font-extrabold text-ink">{photo.title}</h3>}
                  {photo.description && <p className="mt-3 text-lg text-ink-2 leading-relaxed max-w-[50ch]">{photo.description}</p>}
                  <div className="grid grid-cols-3 gap-3 mt-6">
                    {photos
                      .slice(index, index + 3)
                      .map((thumb, thumbIndex) => (
                        <div key={thumb._id || thumbIndex} className="aspect-square w-full bg-paper-3 overflow-hidden">
                          <img
                            src={`${BASE_URL}${thumb.imageUrl}`}
                            alt={`Thumbnail ${thumbIndex + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default PhysioGallery;
