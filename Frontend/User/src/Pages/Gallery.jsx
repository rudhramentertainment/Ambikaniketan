import React from "react";
import Header from "../Components/Header";
import GalleryHero from "../Components/ui/GalleryHero";
import CharitableMediaGallery from "../Components/CharitableMediaGallery";
import GalleryCarousal from "../Components/GalleryCarousal";
import HelpUs from "../Components/HelpUs";
import Footer from "../Components/Footer";

const Gallery = () => {
  return (
    <>
      <Header />
      <main>
        <GalleryHero />
        <CharitableMediaGallery />
        <GalleryCarousal />
        <HelpUs />
      </main>
      <Footer />
    </>
  );
};

export default Gallery;
