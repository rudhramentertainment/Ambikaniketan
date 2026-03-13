import React from 'react'
import Header from '../Components/Header'
import EyeHospitalSection from '../Components/EyeHospitalSection'
import AboutEyeHospital from '../Components/AboutEyeHospital'
import EyeHospitalDonationForm from '../Components/EyeHospitalDonationForm'
import Footer from '../Components/Footer'

const EyeHospital = () => {
  return (
    <>
      <Header />
      <EyeHospitalSection />
      <AboutEyeHospital />
      <EyeHospitalDonationForm />
      <Footer />
    </>
  )
}

export default EyeHospital
