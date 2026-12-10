import React from "react";
import Header from "../Components/Header";
import GaushalaSection from "../Components/GaushalaSection";
import AboutGaushala from "../Components/AboutGaushala";
import GaushalaDonationForm from "../Components/GaushalaDonationForm";
import Footer from "../Components/Footer";
import SevaPhotos from "../Components/ui/SevaPhotos";
import { GALLERY } from "../config/photos";

const Gaushala = () => (
  <>
    <Header />
    <main>
      <GaushalaSection />
      <AboutGaushala />
      <SevaPhotos photos={GALLERY.gaushala} />
      <GaushalaDonationForm />
    </main>
    <Footer />
  </>
);

export default Gaushala;
