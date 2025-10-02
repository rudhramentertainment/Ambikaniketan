import React from 'react'
import Header from '../Components/Header'
import GaushalaSection from '../Components/GaushalaSection'
import AboutGaushala from '../Components/AboutGaushala'
import GaushalaGallery from '../Components/GaushalaGallery'
import DonateSection from '../Components/DonateSection'
import Footer from '../Components/Footer'
import LiveDonation from '../Components/LiveDonation'

const Gaushala = () => {
  return (
    <>
      <Header />
      <LiveDonation route="/gaushaladonation" />

      <GaushalaSection />
      <AboutGaushala />
      <GaushalaGallery />
      <DonateSection />
      <Footer />
    </>
  )
}

export default Gaushala