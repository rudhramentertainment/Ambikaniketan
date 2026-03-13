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
    <section className="bg-[#f9f0dc] py-12 px-4 sm:px-8 lg:px-16">
      <h2 className="text-center text-xl md:text-2xl lg:text-3xl font-semibold text-red-900 mb-8">
        Physiotherapy Gallery
      </h2>

      <div className="max-w-5xl mx-auto">
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true, el: ".custom-pagination" }}
          spaceBetween={20}
          className="w-full"
        >
          {photos.map((photo, index) => (
            <SwiperSlide key={photo._id || index}>
              <div className="w-full flex flex-col items-center">

                {/* ✅ Main Photo */}
                <div className="w-full sm:w-3/4 md:w-2/3 lg:w-1/2 aspect-square mx-auto">
                  <img
                    src={`${BASE_URL}${photo.imageUrl}`}
                    alt={photo.title || `Physiotherapy ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg shadow-lg"
                  />
                </div>

                {/* ✅ 3 Thumbnails */}
                <div className="grid grid-cols-3 gap-4 mt-4 w-full sm:w-3/4 md:w-2/3 lg:w-1/2">
                  {photos
                    .slice(index, index + 3)
                    .map((thumb, thumbIndex) => (
                      <div
                        key={thumb._id || thumbIndex}
                        className="aspect-square w-full"
                      >
                        <img
                          src={`${BASE_URL}${thumb.imageUrl}`}
                          alt={`Thumbnail ${thumbIndex + 1}`}
                          className="w-full h-full object-cover rounded-lg shadow"
                        />
                      </div>
                    ))}
                </div>

                {/* ✅ Caption */}
                <p className="mt-4 text-center text-gray-700 text-sm md:text-base">
                  {photo.title} – {photo.description}
                </p>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* ✅ Pagination */}
        <div className="custom-pagination flex justify-center mt-6"></div>
      </div>
    </section>
  );
};

export default PhysioGallery;
