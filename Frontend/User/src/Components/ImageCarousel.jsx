import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import React from "react";

const ImageCarousel = () => {
  const images = [
    "/Mandir/mandir26.jpg",
    "/Mandir/mandir18.jpg",
    "/Mandir/mandir30.jpg",
    "/Mandir/mandir20.jpg",
  ];

  return (
    <section className="bg-[#f8f1e3] py-12">
      <div className="container mx-auto px-4" style={{ maxWidth: "1200px" }}>
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-center underline mb-10 text-[#8D2032]">
          Temple Gallery
        </h2>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Pagination]}
          pagination={{
            clickable: true,
            el: ".custom-swiper-pagination", // ✅ Custom pagination container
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
              <div className="w-full h-[180px] sm:h-[220px] md:h-[250px] lg:h-[300px] overflow-hidden rounded-md shadow">
                <img
                  src={src}
                  alt={`Temple Gallery ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* ✅ Dots placed outside, below carousel */}
        <div className="custom-swiper-pagination mt-4 flex justify-center"></div>
      </div>
    </section>
  );
};

export default ImageCarousel;
