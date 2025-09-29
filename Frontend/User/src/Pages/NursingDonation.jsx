import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import NursingDonationSection from '../Components/NursingDonationSection'
import NursingDetails from '../Components/NursingDetails'

const NursingDonation = () => {
  return (
   <>
    <Header/>   
        <NursingDonationSection/>
        <NursingDetails/>
    <Footer/>
   </>
  )
}

export default NursingDonation