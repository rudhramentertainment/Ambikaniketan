import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import PhysioSection from '../Components/PhysioSection'
import AboutPhysio from '../Components/AboutPhysio'
import PhysioGallery from '../Components/PhysioGallery'
import DonateSection from '../Components/DonateSection'

const Physio = () => {
  return (
    <>
        <Header/>
        <PhysioSection/>
        <AboutPhysio/>
        <PhysioGallery/>
        <DonateSection/>
        <Footer/>
    </>
  )
}

export default Physio