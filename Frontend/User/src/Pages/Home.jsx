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
                <ImageCarousel />
                {/* kept a full section away from the red policy card in Seva and the subscribe card above the footer */}
                <DonateBand />
                <Events />
                <VisitorsGuide />
            </main>
            <Footer />
        </>
    );
};

export default Home;
