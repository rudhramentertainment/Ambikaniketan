import React from "react";
import Header from "../Components/Header";
import NursingSection from "../Components/NursingSection";
import AboutNursing from "../Components/AboutNursing";
import NursingGallery from "../Components/NursingGallery";
import Footer from "../Components/Footer";
import SevaPhotos from "../Components/ui/SevaPhotos";
import { GALLERY } from "../config/photos";

const Nursing = () => (
  <>
    <Header />
    <main>
      <NursingSection />
      <AboutNursing />
      <SevaPhotos photos={GALLERY.nursing} />
      <NursingGallery />
    </main>
    <Footer />
  </>
);

export default Nursing;
