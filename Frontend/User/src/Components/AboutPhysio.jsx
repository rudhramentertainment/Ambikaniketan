import React from 'react'

const AboutPhysio = () => {
   return (
     <section
      className="relative w-full bg-orange-500 text-white px-4 sm:px-8 md:px-16 py-12 md:py-20"
      style={{
        backgroundImage: "url('/donationtexture.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "contain",
      }}
    >
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-orange-500/90"></div>

      <div className="relative max-w-5xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6">
          About Physio Therapy Hospital
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum
          suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan
          lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing
          elit, sed do eiusmod tempor incididunt ut labore et dolore magna
          aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra
          maecenas accumsan lacus vel facilisis.
        </p>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mt-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Quis ipsum
          suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan
          lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing
          elit, sed do eiusmod tempor incididunt ut labore et dolore magna
          aliqua.
        </p>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mt-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Quis ipsum
          suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan
          lacus vel facilisis.
        </p>
      </div>
    </section>
  )
}

export default AboutPhysio