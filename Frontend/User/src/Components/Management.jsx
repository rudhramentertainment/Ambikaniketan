import React from "react";

const Management = () => {
  return (
    <section
      className="relative py-20 overflow-hidden"
      style={{ backgroundColor: "#F4E1C1" }}
    >
      {/* Top Right Mandala */}
      <img
        src="/decoration 1.png"
        alt="Mandala Decoration"
        className="absolute top-0 right-0 w-40 md:w-60 opacity-80 pointer-events-none select-none"
      />

      {/* Bottom Left Mandala */}
      <img
        src="/decoration 2.png"
        alt="Mandala Decoration"
        className="absolute bottom-0 left-0 w-40 md:w-60 opacity-80 pointer-events-none select-none"
      />

      {/* Main Container */}
      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        {/* Heading */}
        <h2 className="text-2xl md:text-4xl font-bold text-[#8D2032] mb-10">
          The Management
        </h2>

        {/* White Box with Proper Image Fit */}
        <div className="bg-white w-full max-w-4xl h-56 md:h-72 mx-auto mb-10 shadow-lg rounded-lg overflow-hidden">
          <img
            src="/trustee1.jpg"
            alt="Management"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Content */}
        <div className="max-w-4xl mx-auto text-left text-[#8D2032] space-y-6 text-base md:text-lg leading-relaxed">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
            ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
            accumsan lacus vel facilisis.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
            ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
            accumsan lacus vel facilisis.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
            ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
            accumsan lacus vel facilisis.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
            ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
            accumsan lacus vel facilisis.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Management;
