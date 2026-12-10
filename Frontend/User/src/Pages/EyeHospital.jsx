import React from "react";
import Header from "../Components/Header";
import EyeHospitalSection from "../Components/EyeHospitalSection";
import AboutEyeHospital from "../Components/AboutEyeHospital";
import EyeHospitalDonationForm from "../Components/EyeHospitalDonationForm";
import Footer from "../Components/Footer";
import SevaPhotos from "../Components/ui/SevaPhotos";
import { GALLERY } from "../config/photos";

const EyeHospital = () => (
  <>
    <Header />
    <main>
      <EyeHospitalSection />
      <AboutEyeHospital />
      <SevaPhotos photos={GALLERY.eye} />
      <EyeHospitalDonationForm />
    </main>
    <Footer />
  </>
);

export default EyeHospital;
