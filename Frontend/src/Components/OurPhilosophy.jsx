import React from "react";

const OurPhilosophy = () => {
  return (
    <section
      className="relative text-white py-20 overflow-hidden"
      style={{
        backgroundColor: "#8D2032",
      }}
    >
      {/* Top Right Mandala Decoration (desktop only) */}
      <img
        src="/mission and philosophy2.png"
        alt="Mandala Decoration"
        className="absolute top-0 right-0 w-40 md:w-60 opacity-60 hidden md:block pointer-events-none select-none"
      />

      {/* Main Container */}
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          
          {/* Left Side: Face Image */}
          <div className="flex justify-center md:justify-start w-full md:w-1/2">
            <img
              src="/amba mata face.png"
              alt="Face Illustration"
              className="w-48 md:w-72 lg:w-80"
              style={{marginRight: '100px'}}
            />
          </div>

          {/* Right Side: Text Content */}
          <div className="w-full md:w-1/2 text-left" >
            {/* Red Dot + Heading */}
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-xl md:text-3xl font-semibold underline underline-offset-4">
                Our Philosophy
              </h3>
            </div>

            {/* Text */}
            <p className="text-base md:text-lg leading-relaxed mb-6 align-left">
              <span className="font-bold">Baa</span> Lorem ipsum dolor sit amet,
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
        </div>
      </div>
    </section>
  );
};

export default OurPhilosophy;
