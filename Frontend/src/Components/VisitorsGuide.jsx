import React from "react";

const VisitorsGuide = () => {
  return (
    <section
      className="relative bg-[#8D2032] py-12 text-white"
      style={{
        backgroundImage: `url('/ganesh ji.png')`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right center",
        backgroundSize: "contain",
      }}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 underline underline-offset-4">
          Visitors’ Guide
        </h2>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Side Text */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-yellow-400 mb-2">
                Daily Activities at Temple:
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                ipsum suspendisse ultrices gravida. Risus commodo viverra
                maecenas accumsan lacus vel facilisis.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-yellow-400 mb-2">
                How to reach:
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                ipsum suspendisse ultrices gravida. Risus commodo viverra
                maecenas accumsan lacus vel facilisis.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-yellow-400 mb-2">
                Accommodation:
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                ipsum suspendisse ultrices gravida. Risus commodo viverra
                maecenas accumsan lacus vel facilisis.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-yellow-400 mb-2">
                Prasad:
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                ipsum suspendisse ultrices gravida. Risus commodo viverra
                maecenas accumsan lacus vel facilisis.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-yellow-400 mb-2">
                Things To Do:
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                ipsum suspendisse ultrices gravida. Risus commodo viverra
                maecenas accumsan lacus vel facilisis.
              </p>
            </div>
          </div>

          {/* Right Side Map (centered vertically) */}
          <div className="flex items-center justify-center">
            <div className="bg-[#f5d49c] shadow-lg rounded-md overflow-hidden w-full md:w-[90%]">
              <h3 className="text-center text-lg md:text-xl font-semibold text-[#8D2032] py-3">
                Temple Map
              </h3>
              <iframe
                title="Temple Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.487518763924!2d72.80897231476394!3d21.160173985926834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f9fc02e5e5f%3A0x6f8a4a1d5e69d3dd!2sAmbika%20Niketan%20Temple!5e0!3m2!1sen!2sin!4v1634053632000!5m2!1sen!2sin"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                className="rounded-b-md"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitorsGuide;
