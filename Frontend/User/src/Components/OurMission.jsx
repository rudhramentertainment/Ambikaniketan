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
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-8 md:gap-12 p-6 bg-transparent rounded-lg">
          {/* Red Dot - Top in mobile, Left in desktop */}
          <div className="flex-shrink-0 order-1 md:order-none md:self-start">
            <img
              src="/big red dot.png"
              alt="Red Circle"
              className="w-12 sm:w-16 md:w-20 lg:w-24 mx-auto md:mx-0"
            />
          </div>

          {/* Text Content */}
          <div className="max-w-xl order-2 text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 underline underline-offset-4">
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

          {/* Right Image - Hidden on mobile, visible on md+ */}
          <div className="flex-shrink-0 order-3 md:ml-8 hidden md:block">
            <img
              src="/amba mata hands.png"
              alt="Trishul and Hands"
              className="w-40 sm:w-56 md:w-72 lg:w-[420px] mx-auto md:mx-0 object-contain"
              style={{marginTop:"-190px"}}
            />
          </div>
        </div>


      </div>
    </section>
  );
};

export default OurMission;
