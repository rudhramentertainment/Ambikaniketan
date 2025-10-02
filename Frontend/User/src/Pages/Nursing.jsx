import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import NursingSection from '../Components/NursingSection'
import AboutNursing from '../Components/AboutNursing'
import NursingGallery from '../Components/NursingGallery'
import DonateSection from '../Components/DonateSection'
import LiveDonation from '../Components/LiveDonation'

const Nursing = () => {
    return (
        <>
            <Header />
            <LiveDonation route="/nursinghospitaldonation" />

                <NursingSection/>
                <AboutNursing/>
                <NursingGallery/>
                <DonateSection/>
            <Footer />
        </>
    )
}

export default Nursing