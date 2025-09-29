import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import React from "react";

const Inspiration = () => {
  const images = [
    "/Baa/baa08.jpg",
    "/Baa/baa09.jpg",
    "/Baa/baa10.jpg",
  ];

  return (
    <section className="bg-[#f8f1e3] py-12">
      <div className="container mx-auto px-4" style={{ maxWidth: "1200px" }}>
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-center underline mb-10 text-[#8D2032]">
          Our Inspiration
        </h2>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Pagination]}
          pagination={{
            clickable: true,
            el: ".inspiration-pagination", // ✅ Custom pagination container
          }}
          spaceBetween={16}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {images.map((src, idx) => (
            <SwiperSlide key={idx}>
              {/* ✅ Fully fit image */}
              <div className="w-full h-[180px] sm:h-[220px] md:h-[250px] lg:h-[300px] overflow-hidden rounded-md shadow">
                <img
                  src={src}
                  alt={`Inspiration ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* ✅ Dots below carousel */}
        <div className="inspiration-pagination mt-4 flex justify-center"></div>
      </div>
    </section>
  );
};

export default Inspiration;
