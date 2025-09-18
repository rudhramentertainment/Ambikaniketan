import React from 'react'
import Header from '../Components/Header'
import Inspiration from '../Components/Inspiration'
import MissionPhilosophy from '../Components/MissionPhilosophy'
import OurMission from '../Components/OurMission'
import OurPhilosophy from '../Components/OurPhilosophy'
import Trustees from '../Components/Trustees'
import Management from '../Components/Management'
import HelpUs from '../Components/HelpUs'
import Footer from '../Components/Footer'

const Aboutus = () => {
  return (
    <>
      <Header />
      <section
        className="relative bg-cover bg-center py-12"
        style={{
          backgroundColor: '#f5a623', // Solid yellow base
          backgroundImage: `url('/bg texture.png')`, // Texture image on top
          backgroundBlendMode: 'multiply', // Blends yellow + texture
        }}
      >
        <div className="container mx-auto px-6 md:px-12 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Left Side - YouTube Video */}
            <div className="w-full aspect-video rounded-lg shadow-lg overflow-hidden">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ" // replace with your video link
                title="YouTube video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            {/* Right Side - Text */}
            <div className="text-center md:text-left">
              {/* Gujarati Title Image */}
              <img
                src="/sau nu karo kalyan.png"
                alt="સૌનું કરો કલ્યાણ"
                className="mx-auto md:mx-0 w-[220px] md:w-[280px] mb-3"
              />

              <p className="text-[#8D2032] font-semibold mb-4">Bharti Maiya</p>

              <p className="text-white text-sm md:text-base leading-relaxed mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
                accumsan lacus vel facilisis.
              </p>
              <p className="text-white text-sm md:text-base leading-relaxed mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
                accumsan lacus vel facilisis.
              </p>
              <p className="text-white text-sm md:text-base leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
                accumsan lacus vel facilisis.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Inspiration/>
      <MissionPhilosophy/>
      <OurMission/>
      <OurPhilosophy/>
      <Trustees/>
      <Management/>
      <HelpUs/>
      <Footer/>
    </>
  )
}

export default Aboutus
