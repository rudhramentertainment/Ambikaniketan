import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";


const EyeHospitalSection = () => {
     const slides = ["/eye.png", "/eye.png", "/eye.png", "/eye.png"];
          const [current, setCurrent] = useState(0);
        
          const prevSlide = () => {
            setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
          };
        
          const nextSlide = () => {
            setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
          };
  return (
     <section
         className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden"
         style={{
           backgroundImage: "url('/eye.png')",
           backgroundSize: "cover",   // 👈 show full image, no cutting
           backgroundRepeat: "no-repeat",
           backgroundPosition: "center",
         }}
       >
             {/* ✅ Make overlay lighter so background shows */}
       
       
             <div className="relative container mx-auto px-6 md:px-12 z-10 flex flex-col md:flex-row items-center justify-between gap-10">
               {/* Left Content */}
               <div className="max-w-lg text-left">
                 <h2 className="text-4xl md:text-5xl font-bold mb-4">Eye Hospital</h2>
                 <p className="text-sm md:text-base leading-relaxed mb-6">
                   Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                   eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                   ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                   aliquip ex ea commodo consequat.
                 </p>
                 <button className="bg-[#5A2D34] hover:bg-[#421f25] transition px-6 py-3 rounded-lg text-white font-semibold">
                   Explore Now
                 </button>
               </div>
       
               {/* Right Carousel */}
               <div className="relative w-full md:w-1/2 max-w-lg bg-white rounded-lg shadow-lg overflow-hidden">
                 <img
                   src={slides[current]}
                   alt="Cow"
                   className="w-full h-72 md:h-96 object-cover"
                 />
       
                 {/* Left Arrow */}
                 <button
                   onClick={prevSlide}
                   className="absolute top-1/2 -translate-y-1/2 left-3 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full"
                 >
                   <ChevronLeft size={24} />
                 </button>
       
                 {/* Right Arrow */}
                 <button
                   onClick={nextSlide}
                   className="absolute top-1/2 -translate-y-1/2 right-3 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full"
                 >
                   <ChevronRight size={24} />
                 </button>
       
                 {/* Dots */}
                 <div className="flex justify-center gap-2 mt-3 pb-3">
                   {slides.map((_, index) => (
                     <span
                       key={index}
                       onClick={() => setCurrent(index)}
                       className={`w-3 h-3 rounded-full cursor-pointer ${
                         current === index ? "bg-[#5A2D34]" : "bg-gray-400"
                       }`}
                     ></span>
                   ))}
                 </div>
               </div>
             </div>
           </section>
  )
}

export default EyeHospitalSection