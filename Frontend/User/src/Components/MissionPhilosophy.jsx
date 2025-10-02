import React from "react";

const MissionPhilosophy = () => {
  return (
    <section
      className="relative text-white py-16"
      style={{
        backgroundColor: "#8D2032",
        backgroundImage: "url('/mission and philosophy bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Container */}
      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-10">
          Mission & Philosophy
        </h2>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side (Text + Decorations) */}
          <div className="space-y-3.5">
             <center><img
                src="/decoration.png"
                alt="Decoration Top"
                className=""
              /></center>  
            <div className="flex justify-center md:justify-start">
             
            </div>

            <h3 className="font-semibold text-lg">Bharti Maiya</h3>
            <p className="text-sm md:text-base leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
              ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
              accumsan lacus vel facilisis.
            </p>
            <p className="text-sm md:text-base leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
              ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
              accumsan lacus vel facilisis.
            </p>
            <p className="text-sm md:text-base leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
              ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
              accumsan lacus vel facilisis.
            </p>

            <div className="flex justify-center md:justify-start">
             
            </div>
            <center> <img
                src="/decoration2.png"
                alt="Decoration Bottom"
                className=""
              /></center>
          </div>

          {/* Right Side (Image Box in Middle) */}
          <div className="flex justify-center md:justify-end items-center">
            <div className="bg-white w-full md:w-[400px] h-[250px] shadow-lg rounded-md">
              <img src="/Baa/1995 Bhartimaiya Murti Pranpratishtha76.jpg" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionPhilosophy;
