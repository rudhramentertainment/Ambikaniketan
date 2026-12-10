import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const EyeHospitalDonationSection = () => {
  return (
    <section
     className="relative w-full aspect-[16/9] md:aspect-[21/9] max-h-[70svh] overflow-hidden"
     style={{
       backgroundImage: "url('/Eye/eye hospita75.jpg')",
       backgroundSize: "cover",   // 👈 show full image, no cutting
       backgroundRepeat: "no-repeat",
       backgroundPosition: "center",
     }}
   >

       </section>
  )
}

export default EyeHospitalDonationSection