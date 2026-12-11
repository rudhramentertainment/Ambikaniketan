import React from "react";
import Header from "../Components/Header";
import ImageCarousel from "../Components/ImageCarousel";
import VisitorsGuide from "../Components/VisitorsGuide";
import Events from "../Components/Events";
import Seva from "../Components/Seva";
import DonateBand from "../Components/ui/DonateBand";
import Footer from "../Components/Footer";
import VideoCarousel from "../Components/VideoCarousel";
import ImpactBar from "../Components/ui/ImpactBar";

const Home = () => {
    return (
        <>
            <Header />
            <main>
                <VideoCarousel />
                <Seva />
                <ImpactBar />
                <DonateBand />
                <ImageCarousel />
                <Events />
                <VisitorsGuide />
            </main>
            <Footer />
        </>
    );
};

export default Home;
