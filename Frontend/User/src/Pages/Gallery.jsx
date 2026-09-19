import React, { useEffect } from 'react'
import Header from '../Components/Header'
import CharitableMediaGallery from '../Components/CharitableMediaGallery'
import GalleryCarousal from '../Components/GalleryCarousal'
import Seva from '../Components/Seva'
import HelpUs from '../Components/HelpUs'
import Footer from '../Components/Footer'

const Gallery = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
        <Header/>
        <CharitableMediaGallery/>
        <GalleryCarousal/>
        <HelpUs/>
        <Footer/>
    </>
  )
}

export default Gallery