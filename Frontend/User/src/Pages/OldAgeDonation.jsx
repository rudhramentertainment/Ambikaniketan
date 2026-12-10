import React from 'react'
import Header from '../Components/Header'
import OldAgeDonationSection from '../Components/OldAgeDonationSection'
import OldAgeDetails from '../Components/OldAgeDetails'
import Footer from '../Components/Footer'

const OldAgeDonation = () => {
  return (
   <>
    <Header/>
     {/* Floating Live Donate Button with Delayed Pulse */}

    <OldAgeDonationSection/>
    <OldAgeDetails/>
    <Footer/>
   </>
  )
}

export default OldAgeDonation