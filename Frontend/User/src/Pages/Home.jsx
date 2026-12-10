import React from "react";
import Header from "../Components/Header";
import ImageCarousel from "../Components/ImageCarousel";
import VisitorsGuide from "../Components/VisitorsGuide";
import Events from "../Components/Events";
import Seva from "../Components/Seva";
import HelpUs from "../Components/HelpUs";
import Footer from "../Components/Footer";
import VideoCarousel from "../Components/VideoCarousel";
import ImpactStats from "../Components/ui/ImpactStats";

const Home = () => {
    return (
        <>
            <Header />
            <main>
                <VideoCarousel />
                <Seva />
                <ImpactStats />
                <HelpUs />
                <ImageCarousel />
                <Events />
                <VisitorsGuide />
            </main>
            <Footer />
        </>
    );
};

export default Home;
