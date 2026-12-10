import React from "react";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import PageHero from "../Components/ui/PageHero";
import CharitableMediaGallery from "../Components/CharitableMediaGallery";
import GalleryCarousal from "../Components/GalleryCarousal";
import HelpUs from "../Components/HelpUs";
import Footer from "../Components/Footer";

const Gallery = () => {
  const { t } = useTranslation();
  return (
    <>
      <Header />
      <main>
        <PageHero image="/photos/mandir/mandir-03-1280.webp" eyebrow={t("charitableGallery.badge")} title={t("charitableGallery.title")} subtitle={t("charitableGallery.subtitle")} />
        <CharitableMediaGallery />
        <GalleryCarousal />
        <HelpUs />
      </main>
      <Footer />
    </>
  );
};

export default Gallery;
