import React from "react";
import Header from "../Components/Header";
import OldAgeSection from "../Components/OldAgeSection";
import AboutOldAge from "../Components/AboutOldAge";
import OldAgeDonationForm from "../Components/OldAgeDonationForm";
import Footer from "../Components/Footer";
import SevaPhotos from "../Components/ui/SevaPhotos";
import { GALLERY } from "../config/photos";

const OldAgeHome = () => (
  <>
    <Header />
    <main>
      <OldAgeSection />
      <AboutOldAge />
      <SevaPhotos photos={GALLERY.oldage} />
      <OldAgeDonationForm />
    </main>
    <Footer />
  </>
);

export default OldAgeHome;
