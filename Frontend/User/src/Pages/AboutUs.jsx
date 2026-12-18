import React from "react";
import Header from "../Components/Header";
import AboutHero from "../Components/ui/AboutHero";
import { SevaGrid, Legacy, BhartiMaiya, Guides, Trust } from "../Components/AboutSections";
import HelpUs from "../Components/HelpUs";
import Footer from "../Components/Footer";

const Aboutus = () => (
  <>
    <Header />
    <main>
      <AboutHero />
      <SevaGrid />
      <Legacy />
      <BhartiMaiya />
      <Guides />
      <Trust />
      <HelpUs />
    </main>
    <Footer />
  </>
);

export default Aboutus;
