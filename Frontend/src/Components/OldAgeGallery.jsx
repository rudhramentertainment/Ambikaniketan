import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const OldAgeGallery = () => {
    const images = [
    "/yellow texture.png",
    "/yellow texture.png",
    "/yellow texture.png",
    "/yellow texture.png",
    "/yellow texture.png",
    "/yellow texture.png",
  ];
  return (
     <section className="bg-[#f9f0dc] py-12 px-4 sm:px-8 lg:px-16">
         <h2 className="text-center text-xl md:text-2xl lg:text-3xl font-semibold text-red-900 mb-8">
           Gallery
         </h2>
   
         <div className="max-w-5xl mx-auto">
           <Swiper
             modules={[Pagination]}
             pagination={{ clickable: true, el: ".custom-pagination" }}
             spaceBetween={20}
             className="w-full"
           >
             {images.map((img, index) => (
               <SwiperSlide key={index}>
                 <div className="w-full flex flex-col items-center">
                   {/* Main Image - Square */}
                   <div className="w-full aspect-square">
                     <img
                       src={img}
                       alt={`Gallery ${index + 1}`}
                       className="w-full h-full object-cover rounded-lg shadow-lg"
                     />
                   </div>
   
                   {/* Thumbnails - Square */}
                   <div className="grid grid-cols-3 gap-4 mt-4 w-full">
                     {images.slice(index, index + 3).map((thumb, thumbIndex) => (
                       <div key={thumbIndex} className="aspect-square w-full">
                         <img
                           src={thumb}
                           alt={`Thumbnail ${thumbIndex + 1}`}
                           className="w-full h-full object-cover rounded-lg shadow"
                         />
                       </div>
                     ))}
                   </div>
                 </div>
               </SwiperSlide>
             ))}
           </Swiper>
   
           {/* ✅ Custom Pagination placed below */}
           <div className="custom-pagination flex justify-center mt-6"></div>
         </div>
       </section>
  )
}

export default OldAgeGallery