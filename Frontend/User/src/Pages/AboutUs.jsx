import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HeartHandshake } from "lucide-react";
import Header from "../Components/Header";
import PageHero from "../Components/ui/PageHero";
import Info from "../Components/Info";
import Inspiration from "../Components/Inspiration";
import MissionPhilosophy from "../Components/MissionPhilosophy";
import OurMission from "../Components/OurMission";
import Management from "../Components/Management";
import HelpUs from "../Components/HelpUs";
import Footer from "../Components/Footer";

const Aboutus = () => {
  const { t } = useTranslation();
  return (
    <>
      <Header />
      <main>
        <PageHero image="/photos/hero/drone-1920.webp" eyebrow={t("ui.heroEyebrow")} title={t("header.aboutUs")} subtitle={t("footer.tagline")} />

        {/* Temple, Bharti Maiya and the trust (moved here from the home page) */}
        <Info />

        {/* Pujya Bharti Maiya */}
        <section className="section bg-white">
          <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="overflow-hidden rounded-[24px] bg-ink shadow-[var(--shadow-lift)]">
              <iframe
                className="aspect-video w-full"
                src="https://www.youtube-nocookie.com/embed/ljM08Ljrhhs"
                title="Shri Ambika Niketan Temple – Pujya Bharti Maiya"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div>
              <img src="/sau nu karo kalyan.png" alt="સૌનું કરો કલ્યાણ" className="mb-4 w-[220px] md:w-[260px]" />
              <h2 className="h-section">{t("aboutPage.pujyaTitle")}</h2>
              <div className="prose-seva mt-5">
                <p>{t("aboutUsPage.bm_p1")}</p>
                <p>{t("aboutUsPage.bm_p2")}</p>
                <p>{t("aboutUsPage.bm_p3")}</p>
              </div>
              <Link to="/donation" className="btn btn-primary mt-8">
                <HeartHandshake size={18} aria-hidden="true" /> {t("ui.donateNow")}
              </Link>
            </div>
          </div>
        </section>

        <Inspiration />
        <MissionPhilosophy />
        <OurMission />
        <Management />
        <HelpUs />
      </main>
      <Footer />
    </>
  );
};

export default Aboutus;
