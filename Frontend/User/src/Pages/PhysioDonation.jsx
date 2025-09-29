import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import PhysioDonationSection from '../Components/PhysioDonationSection'
import PhysioDetails from '../Components/PhysioDetails'

const PhysioDonation = () => {
    return (
        <>
            <Header />
            <PhysioDonationSection/>
            <PhysioDetails/>
            <Footer />
        </>
    )
}

export default PhysioDonation