import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import React from "react";

const Inspiration = () => {
 const images = [
     "/slide1.png",
     "/slide1.png",
     "/slide1.png",
     "/slide1.png"
   ];
 
   return (
     <section className="bg-[#f8f1e3] py-12">
       <div className="container mx-auto px-4" style={{ maxWidth: "1200px" }}>
         {/* Heading */}
         <h2 className="text-2xl md:text-3xl font-bold text-center underline mb-10 text-[#8D2032] mb-6">
           Our Inspiration
         </h2>
 
         {/* Swiper Carousel */}
         <Swiper
           modules={[Pagination]}
           pagination={{ clickable: true }}
           spaceBetween={16} // smaller gap for mobile
           slidesPerView={2} // default = 2 for mobile
           breakpoints={{
             640: { slidesPerView: 2 },   // Mobile landscape → 2 images
             768: { slidesPerView: 2 },   // Tablet → 2 images
             1024: { slidesPerView: 3 },  // Desktop → 3 images
           }}
         >
           {images.map((src, idx) => (
             <SwiperSlide key={idx} className="flex justify-center">
               <div className="w-full h-[180px] sm:h-[220px] md:h-[250px] bg-white flex items-center justify-center rounded-md shadow">
                 <img
                   src={src}
                   alt={`Temple Gallery ${idx + 1}`}
                   className="max-w-full max-h-full object-contain"
                 />
               </div>
             </SwiperSlide>
           ))}
         </Swiper>
       </div>
     </section>
   );
}

export default Inspiration