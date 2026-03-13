import React from 'react'
import Header from '../Components/Header'
import PhysioSection from '../Components/PhysioSection'
import AboutPhysio from '../Components/AboutPhysio'
import PhysioDonationForm from '../Components/PhysioDonationForm'
import Footer from '../Components/Footer'

const Physio = () => {
  return (
    <>
      <Header />
      <PhysioSection />
      <AboutPhysio />
      <PhysioDonationForm />
      <Footer />
    </>
  )
}

export default Physio