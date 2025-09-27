import React from "react";

const OurMission = () => {
  return (
    <section
      className="relative text-white py-20 overflow-hidden"
      style={{
        backgroundColor: "#8D2032",
      }}
    >
      {/* Mandala Decoration (desktop only) */}
      <img
        src="/mission and philosophy.png"
        alt="Mandala Decoration"
        className="absolute top-0 left-0 w-40 md:w-60 opacity-60 hidden md:block pointer-events-none select-none"
      />

      {/* Main Centered Box */}
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 bg-transparent p-6 rounded-lg text-left">
          
          {/* Red Dot */}
          <div className="flex-shrink-0">
            <img
              src="/big red dot.jpg"
              alt="Red Circle"
              className="w-16 md:w-24"
            />
          </div>

          {/* Text */}
          <div className="max-w-xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 underline underline-offset-4 text-center md:text-left">
              Our Mission
            </h3>
            <p className="text-base md:text-lg leading-relaxed mb-6">
              <span className="font-bold">SANT</span> Lorem ipsum dolor sit amet,
              consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida.
              Risus commodo viverra maecenas accumsan lacus vel facilisis.
            </p>
            <p className="text-base md:text-lg leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse
              ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
            </p>
            <p className="text-base md:text-lg leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse
              ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
            </p>
          </div>

          {/* Ambamata Image */}
          <div className="flex-shrink-0">
            <img
              src="/amba mata hands.png"
              alt="Trishul and Hands"
              className="w-56 md:w-80 lg:w-[420px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
