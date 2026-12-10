import React from 'react';
import Home from './Pages/Home';
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MotionConfig } from "motion/react";
import LanguageSelectorModal from './Components/LanguageSelectorModal';
import Aboutus from './Pages/AboutUs';
import Gallery from './Pages/Gallery';
import Gaushala from './Pages/Gaushala';
import OldAgeHome from './Pages/OldAgeHome';

import School from './Pages/School';
import SchoolDonation from './Pages/SchoolDonation';
import EyeHospital from './Pages/EyeHospital';
import Physio from './Pages/Physio';
import Nursing from './Pages/Nursing';
import NursingDonation from './Pages/NursingDonation';
import ContactUs from './Pages/ContactUs';
import Live from './Pages/Live';
import NotFound from './Pages/NotFound';
import Donation from './Pages/Donation';
import TermsAndConditions from './Pages/TermsAndConditions';
import PrivacyPolicy from './Pages/PrivacyPolicy';
import DonationPolicy from './Pages/DonationPolicy';
import SiteMap from './Pages/SiteMap';
import NonDiscriminationPolicy from './Pages/NonDiscriminationPolicy';
import ScrollToTop from './Components/ScrollToTop';
import DonationSuccess from './Pages/DonationSuccess';
import DonationFailed from './Pages/DonationFailed';

function App() {
  return (
    <>
      <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <LanguageSelectorModal />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<Aboutus />} />
          <Route path='/gallery' element={<Gallery />} />
          <Route path='/gaushala' element={<Gaushala />} />
          <Route path='/gaushaladonation' element={<Gaushala />} />
          <Route path='/oldagehome' element={<OldAgeHome />} />
          <Route path='/oldagehomedonation' element={<OldAgeHome />} />
          <Route path='/school' element={<School />} />
          <Route path='/schooldonation' element={<SchoolDonation />} />
          <Route path='/eyehospital' element={<EyeHospital />} />
          <Route path='/eyehospitaldonation' element={<EyeHospital />} />
          <Route path='/physiotherapy' element={<Physio />} />
          <Route path='/physiotherapydonation' element={<Physio />} />
          <Route path='/nursinghospital' element={<Nursing />} />
          <Route path='/nursinghospitaldonation' element={<NursingDonation />} />
          <Route path='/contact' element={<ContactUs />} />
          <Route path='/live' element={<Live />} />
          <Route path='/donation' element={<Donation />} />
          <Route path='/donation-success' element={<DonationSuccess />} />
          <Route path='/donation-failed' element={<DonationFailed />} />
          {/* Legal & Policy Routes */}
          <Route path='/terms' element={<TermsAndConditions />} />
          <Route path='/privacy' element={<PrivacyPolicy />} />
          <Route path='/donation-policy' element={<DonationPolicy />} />
          <Route path='/non-discrimination-policy' element={<NonDiscriminationPolicy />} />
          <Route path='/sitemap' element={<SiteMap />} />
          {/* Common policy URLs that visitors and compliance scanners try */}
          <Route path='/terms-and-conditions' element={<Navigate to='/terms' replace />} />
          <Route path='/disclaimer' element={<Navigate to='/terms' replace />} />
          <Route path='/refund-policy' element={<Navigate to='/donation-policy' replace />} />
          <Route path='/cookie-policy' element={<Navigate to='/privacy' replace />} />
          <Route path='/grievance' element={<Navigate to='/privacy#grievance' replace />} />
          <Route path='/donate' element={<Navigate to='/donation' replace />} />
          {/* Catch-all route for 404 Not Found Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#191919",
              color: "#fff",
              fontSize: "15px",
              fontWeight: "600",
              padding: "12px 16px",
              borderRadius: "14px",
              boxShadow: "0 12px 32px rgba(0,0,0,0.18)",
            },
            success: { iconTheme: { primary: "#F04452", secondary: "#191919" } },
            error: { iconTheme: { primary: "#F04452", secondary: "#fff" } },
          }}
        />
      </BrowserRouter>
      </MotionConfig>


    </>
  )
}

export default App
