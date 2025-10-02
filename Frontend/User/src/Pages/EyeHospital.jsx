import React from 'react'
import Header from '../Components/Header'
import EyeHospitalSection from '../Components/EyeHospitalSection'
import AboutEyeHospital from '../Components/AboutEyeHospital'
import EyeHospitalGalley from '../Components/EyeHospitalGalley'
import DonateSection from '../Components/DonateSection'
import Footer from '../Components/Footer'
import LiveDonation from '../Components/LiveDonation'

const EyeHospital = () => {
  return (
   <>
    <Header/>
    <LiveDonation route="/eyehospitaldonation" />

    <EyeHospitalSection/>
    <AboutEyeHospital/>
    <EyeHospitalGalley/>
    <DonateSection/>
    <Footer/>
   </>
  )
}

export default EyeHospital