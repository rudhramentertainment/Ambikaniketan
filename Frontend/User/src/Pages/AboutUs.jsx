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
      <section className="bg-paper py-12 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            {/* Left Side - YouTube Video (height matches text column) */}
            <div className="lg:col-span-7 min-w-0 w-full overflow-hidden rounded-2xl min-h-[280px] bg-ink">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/ljM08Ljrhhs"
                title="Shri Ambika Niketan Temple – Pujya Bharti Maiya"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ minHeight: '280px' }}
              ></iframe>
            </div>

            {/* Right Side – Pujya Bharti Maiya content */}
            <div className="lg:col-span-5 min-w-0 text-left flex flex-col justify-center">
              {/* Gujarati Title Image */}
              <img
                src="/sau nu karo kalyan.png"
                alt="સૌનું કરો કલ્યાણ"
                className="w-[220px] md:w-[280px] mb-6"
              />

              <h1 className="text-ink font-extrabold text-4xl md:text-5xl mb-4">{t("aboutPage.pujyaTitle")}</h1>

              {/* Donate Button */}
              <div className="mt-2">
                <Link
                  to="/donation"
                  className="inline-flex items-center min-h-12 px-10 btn-primary font-bold text-lg active:translate-y-px"
                >
                  {t("aboutPage.donate")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-paper pb-16 md:pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
          <div className="border-t border-rule pt-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-start-6 lg:col-span-7 space-y-5 text-xl text-ink-2 leading-relaxed max-w-[65ch]">
              <p>{t("aboutUsPage.bm_p1")}</p>
              <p>{t("aboutUsPage.bm_p2")}</p>
              <p>{t("aboutUsPage.bm_p3")}</p>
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
