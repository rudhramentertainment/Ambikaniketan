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
import VideoCarousel from "../Components/VideoCarousel";

const Home = () => {
    return (
        <>
            <Header />
            <VideoCarousel/>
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
