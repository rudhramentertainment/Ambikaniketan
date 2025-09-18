import React from 'react'
import Header from '../Components/Header'
import OldAgeSection from '../Components/OldAgeSection'
import AboutOldAge from '../Components/AboutOldAge'
import OldAgeGallery from '../Components/OldAgeGallery'
import DonateSection from '../Components/DonateSection'
import Footer from '../Components/Footer'

const OldAgeHome = () => {
  return (
    <>
        <Header/>
        <OldAgeSection/>
        <AboutOldAge/>
        <OldAgeGallery/>
        <DonateSection/>
        <Footer/>
    </>
  )
}

export default OldAgeHome