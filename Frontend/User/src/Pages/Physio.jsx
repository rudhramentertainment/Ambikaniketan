import React from "react";
import Header from "../Components/Header";
import PhysioSection from "../Components/PhysioSection";
import AboutPhysio from "../Components/AboutPhysio";
import PhysioDonationForm from "../Components/PhysioDonationForm";
import Footer from "../Components/Footer";
import SevaPhotos from "../Components/ui/SevaPhotos";
import { GALLERY } from "../config/photos";

const Physio = () => (
  <>
    <Header />
    <main>
      <PhysioSection />
      <AboutPhysio />
      <SevaPhotos photos={GALLERY.physio} />
      <PhysioDonationForm />
    </main>
    <Footer />
  </>
);

export default Physio;
