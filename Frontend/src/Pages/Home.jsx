import React from "react";
import Header from "../Components/Header";
import ImageCarousel from "../Components/ImageCarousel";
import Info from "../Components/Info";
import VisitorsGuide from "../Components/VisitorsGuide";
import Events from "../Components/Events";
import Seva from "../Components/Seva";
import HelpUs from "../Components/HelpUs";
import Contact from "../Components/Contact";
import Footer from "../Components/Footer";

const Home = () => {
    return (
        <>
            <Header />
            <section
                className="relative bg-cover bg-center min-h-[500px] flex items-center"
                style={{
                    backgroundImage: `url('/bghome.png')`,
                }}
            >
                {/* Overlay for readability */}
                <div className="absolute inset-0 bg-black/40"></div>

                <div className="relative container mx-auto px-6 py-10 flex flex-col md:flex-row items-center md:items-start md:justify-between">
                    {/* Left (Background Image is already applied, so we don't need extra here) */}

                    {/* Right Text Section */}
                    <div className="md:w-1/2 w-full text-white md:text-right text-center md:ml-auto">
                        {/* Replace text with image */}
                        <img
                            src="/sau nu karo kalyan.png" 
                            alt="સૌનું કરો કલ્યાણ"
                            className="mx-auto md:ml-auto md:mr-0 w-[200px] md:w-[260px]" // adjust size
                        />

                        <p className="mt-1 text-sm" style={{ color: "#8D2032" }}>Bharti Maiya</p>

                        <p className="mt-4 text-sm md:text-base leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                            ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
                            accumsan lacus vel facilisis.
                        </p>
                        <p className="mt-4 text-sm md:text-base leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                            ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
                            accumsan lacus vel facilisis.
                        </p>
                        <p className="mt-4 text-sm md:text-base leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
                            ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
                            accumsan lacus vel facilisis.
                        </p>
                    </div>

                </div>
            </section>
            <ImageCarousel/>
            <Info/>
            <VisitorsGuide/>
            <Events/>
            <Seva/>
            <HelpUs/>
            <Contact/>
            <Footer/>
        </>
    );
};

export default Home;
