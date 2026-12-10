import React from "react";
import Header from "../Components/Header";
import SchoolSection from "../Components/SchoolSection";
import AboutSchool from "../Components/AboutSchool";
import SchoolGallery from "../Components/SchoolGallery";
import Footer from "../Components/Footer";
import SevaPhotos from "../Components/ui/SevaPhotos";
import { GALLERY } from "../config/photos";

const School = () => (
  <>
    <Header />
    <main>
      <SchoolSection />
      <AboutSchool />
      <SevaPhotos photos={GALLERY.school} />
      <SchoolGallery />
    </main>
    <Footer />
  </>
);

export default School;
