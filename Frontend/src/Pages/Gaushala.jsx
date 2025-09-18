import React from 'react'
import Header from '../Components/Header'
import GaushalaSection from '../Components/GaushalaSection'
import AboutGaushala from '../Components/AboutGaushala'
import GaushalaGallery from '../Components/GaushalaGallery'
import DonateSection from '../Components/DonateSection'
import Footer from '../Components/Footer'

const Gaushala = () => {
  return (
    <>
        <Header/>
        <GaushalaSection/>
        <AboutGaushala/>
        <GaushalaGallery/>
        <DonateSection/>
        <Footer/>
    </>
  )
}

export default Gaushala