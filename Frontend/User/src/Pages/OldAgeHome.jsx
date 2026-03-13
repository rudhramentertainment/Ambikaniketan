import React from 'react'
import Header from '../Components/Header'
import OldAgeSection from '../Components/OldAgeSection'
import AboutOldAge from '../Components/AboutOldAge'
import OldAgeDonationForm from '../Components/OldAgeDonationForm'
import Footer from '../Components/Footer'

const OldAgeHome = () => {
  return (
    <>
      <Header />
      <OldAgeSection />
      <AboutOldAge />
      <OldAgeDonationForm />
      <Footer />
    </>
  )
}

export default OldAgeHome
