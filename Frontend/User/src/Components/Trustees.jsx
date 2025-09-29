import React from "react";

const Trustees = () => {
  return (
    <section
      className="relative text-black py-20 overflow-hidden"
      style={{
        backgroundColor: "#E6A318",
      }}
    >
      {/* Left Top Trishul Decoration */}
      <img
        src="/amba mata hands 2.png"
        alt="Trishul Decoration"
        className="absolute top-0 left-0 w-32 md:w-48 opacity-80 pointer-events-none select-none"
      />

      {/* Main Container */}
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-12 text-[#8D2032]">
          Trustees
        </h2>

        {/* Trustee 1 */}
        <div className="flex flex-col md:flex-row items-start gap-6 mb-12">
          {/* White Box with Image */}
          <div className="bg-white w-full md:w-1/3 aspect-square flex-shrink-0 rounded-lg shadow-lg overflow-hidden">
            <img
              src="/trustee2.jpg"
              alt="Trustee 1"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text */}
          <div className="w-full md:w-2/3 text-base md:text-lg leading-relaxed text-[#8D2032]">
            <p className="mb-4">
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

        {/* Trustee 2 */}
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* White Box with Image */}
          <div className="bg-white w-full md:w-1/3 aspect-square flex-shrink-0 rounded-lg shadow-lg overflow-hidden">
            <img
              src="/trustee1.jpg"
              alt="Trustee 2"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text */}
          <div className="w-full md:w-2/3 text-base md:text-lg leading-relaxed text-[#8D2032]">
            <p className="mb-4">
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
      </div>
    </section>
  );
};

export default Trustees;
