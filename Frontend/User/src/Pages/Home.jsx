import React, { useRef } from "react";
import Header from "../Components/Header";
import ImageCarousel from "../Components/ImageCarousel";
import Info from "../Components/Info";
import VisitorsGuide from "../Components/VisitorsGuide";
import Events from "../Components/Events";
import Seva from "../Components/Seva";
import HelpUs from "../Components/HelpUs";
import Contact from "../Components/Contact";
import Footer from "../Components/Footer";
import VideoCarousel from "../Components/VideoCarousel";

const Home = () => {
    const eventsRef = useRef(null);
    const visitorsGuideRef = useRef(null);

    const scrollToEvents = () => {
        if (eventsRef.current) {
            eventsRef.current.scrollIntoView({ behavior: "smooth" });
        }
    };

    const scrollToVisitorsGuide = () => {
        if (visitorsGuideRef.current) {
            visitorsGuideRef.current.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            <Header />
            <VideoCarousel
                scrollToEvents={scrollToEvents}
                scrollToVisitorsGuide={scrollToVisitorsGuide}
            />
            <Seva />
            <ImageCarousel />
            <div ref={eventsRef}>
                <Events />
            </div>
            <Info />
            <div ref={visitorsGuideRef}>
                <VisitorsGuide />
            </div> <br /><br /><br />
            <HelpUs />
            <Contact />
            <Footer />
        </>
    );
};

export default Home;
