import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import PhysioSection from '../Components/PhysioSection'
import AboutPhysio from '../Components/AboutPhysio'
import PhysioGallery from '../Components/PhysioGallery'
import DonateSection from '../Components/DonateSection'
import LiveDonation from '../Components/LiveDonation'

const Physio = () => {
  return (
    <>
        <Header/>
     <LiveDonation route="/physiotherapydonation" />

        <PhysioSection/>
        <AboutPhysio/>
        <PhysioGallery/>
        <DonateSection/>
        <Footer/>
    </>
  )
}

export default Physio