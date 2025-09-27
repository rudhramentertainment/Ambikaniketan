import React from "react";

const Info = () => {
  return (
    <section
      className="relative bg-cover bg-center py-12"
      style={{
        backgroundImage: `url('/bgyellow.png')`, // yellow background
        height: '100%',
      }}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative">
        {/* === Decorative Pattern Top Right === */}
        <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8">
          {/* <img
            src="/decoration 1.png"
            alt="Pattern Top Right"
            className="w-28 md:w-40 opacity-80 pointer-events-none select-none"
          /> */}
        </div>

        {/* Top Section */}
        <div className="grid md:grid-cols-2 gap-8 items-center relative z-10">
          {/* Left Image */}
          <div className="flex justify-center">
            <img
              src="/temple.png"
              alt="Temple"
              className="rounded-lg shadow-lg w-full md:w-[90%] object-cover"
            />
          </div>

          {/* Right Text */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#8D2032] mb-4">
              Welcome to Shri Ambika Niketan Trust
            </h2>
            <p className="text-sm md:text-base text-gray-800 leading-relaxed mb-4">
              Ambika Niketan Temple is one of the most prominent pilgrimage
              places of Surat city. It is located on the banks of the River Tapi
              and was built by the devotee of the Goddess, late Smt Bharati
              Maiya. The two-storied structure, built in the year 1969, houses
              the idol of Ashtabhuja Ambika – an avatar of Shakti. Goddess
              Ambika has ashtabhuja, meaning eight hands, and is seen looking
              graceful in a beautiful sari, smiling sweetly to bless all her
              followers.
            </p>
            <p className="text-sm md:text-base text-gray-800 leading-relaxed">
              In this temple you can also find mini shrines that are dedicated
              to Lord Shiva, Lord Rama, Goddess Sita and Laxmi Narayan. A lot of
              worshippers visit this place of pilgrim all across the year but it
              is seen that the temple is mostly crowded during the Hindu
              festival of Navratri. The celebrations of the Navratri are
              conducted with great fervor.
            </p>
          </div>
        </div>

        {/* === Decorative Pattern Bottom Left === */}
        <div className="absolute bottom-0 left-0 transform -translate-x-8 translate-y-8">
          {/* <img
            src="/decoration 1.png"
            alt="Pattern Bottom Left"
            className="w-28 md:w-40 opacity-80 pointer-events-none select-none"
          /> */}
        </div>

        {/* Bottom Section */}
        <div className="grid md:grid-cols-2 gap-8 items-center mt-12 relative z-10">
          {/* Left Text */}
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-center text-[#8D2032] mb-4">
              How It All Started
            </h2>
            <p className="text-sm md:text-base text-gray-800 leading-relaxed mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
              ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
              accumsan lacus vel facilisis.
            </p>
            <p className="text-sm md:text-base text-gray-800 leading-relaxed mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
              ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
              accumsan lacus vel facilisis.
            </p>
            <p className="text-sm md:text-base text-gray-800 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
              ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
              accumsan lacus vel facilisis.
            </p>
          </div>

          {/* Right Journey/Timeline */}
          <div className="flex justify-center">
            <img
              src="/journey.png"
              alt="Journey Timeline"
              className="rounded-lg shadow-lg w-full md:w-[90%] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Info;
