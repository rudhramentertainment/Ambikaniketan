import React from 'react';
import Header from './Components/Header';
import Home from './Pages/Home';
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Routes, Route, Router, Navigate } from "react-router-dom";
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
import NursingDonationSection from './Components/NursingDonationSection';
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
          reverseOrder={false}
          toastOptions={{
            // Default styles
            style: {
              background: "#fff8f2",
              color: "#8D2032",     // deep maroon text
              fontSize: "15px",
              fontWeight: "500",
              border: "1px solid #f97316", // orange border
              padding: "12px 16px",
              borderRadius: "12px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
            },
            // Success style
            success: {
              style: {
                background: "#f0fdf4", // light green
                color: "#166534",      // dark green text
                border: "1px solid #22c55e",
              },
              iconTheme: {
                primary: "#22c55e",
                secondary: "#f0fdf4",
              },
            },
            // Error style
            error: {
              style: {
                background: "#fef2f2", // light red background
                color: "#991b1b",      // dark red
                border: "1px solid #ef4444",
              },
              iconTheme: {
                primary: "#ef4444",
                secondary: "#fef2f2",
              },
            },
          }}
        />
      </BrowserRouter>


    </>
  )
}

export default App
