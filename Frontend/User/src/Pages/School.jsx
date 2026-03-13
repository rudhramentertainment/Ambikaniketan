import React from 'react'
import Header from '../Components/Header'
import SchoolSection from '../Components/SchoolSection'
import AboutSchool from '../Components/AboutSchool'
import SchoolGallery from '../Components/SchoolGallery'
import DonateSection from '../Components/DonateSection'
import Footer from '../Components/Footer'
import LiveDonation from '../Components/LiveDonation'

const School = () => {
  return (
    <>
        <Header/>
       <LiveDonation route="/schooldonation" />

        <SchoolSection/>
        <AboutSchool/>
        <SchoolGallery/>
        <DonateSection/>
        <Footer/>
    </>
  )
}

export default School