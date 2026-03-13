import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from "react-i18next"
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
  const { t } = useTranslation()
  return (
    <>
      <Header />
      <section
        className="relative bg-cover bg-center py-12"
        style={{
          backgroundImage: `url('/bg texture.png')`,
          backgroundBlendMode: 'multiply',
        }}
      >
        <div className="container mx-auto px-6 md:px-12 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-10 items-stretch">
            {/* Left Side - YouTube Video (height matches text column) */}
            <div className="w-full rounded-lg shadow-lg overflow-hidden min-h-[280px]">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/ljM08Ljrhhs"
                title="Shri Ambika Niketan Temple – Pujya Bharti Maiya"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ minHeight: '280px' }}
              ></iframe>
            </div>

            {/* Right Side – Pujya Bharti Maiya content */}
            <div className="text-center md:text-left flex flex-col justify-center">
              {/* Gujarati Title Image */}
              <img
                src="/sau nu karo kalyan.png"
                alt="સૌનું કરો કલ્યાણ"
                className="mx-auto md:mx-0 w-[220px] md:w-[280px] mb-3"
              />

              <p className="text-[#8D2032] font-bold text-lg mb-3">{t("aboutPage.pujyaTitle")}</p>

              <p className="text-[#8D2032] text-sm md:text-base leading-relaxed mb-4 text-justify">
                {t("aboutUsPage.bm_p1")}
              </p>
              <p className="text-[#8D2032] text-sm md:text-base leading-relaxed mb-4 text-justify">
                {t("aboutUsPage.bm_p2")}
              </p>
              <p className="text-[#8D2032] text-sm md:text-base leading-relaxed mb-6 text-justify">
                {t("aboutUsPage.bm_p3")}
              </p>

              {/* Donate Button */}
              <div className="mt-4 flex justify-center md:justify-start">
                <Link
                  to="/donation"
                  className="bg-[#FF9100] text-white font-bold py-3 px-10 rounded-2xl shadow-md hover:bg-[#FF8000] transition-all duration-300 uppercase tracking-wider text-sm sm:text-base"
                >
                  {t("aboutPage.donate")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Inspiration />
      <MissionPhilosophy />
      <OurMission />
      <OurPhilosophy />
      {/* <Trustees /> */}
      <Management />
      <HelpUs />
      <Footer />
    </>
  )
}

export default Aboutus
