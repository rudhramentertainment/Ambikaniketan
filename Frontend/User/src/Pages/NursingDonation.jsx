import React from "react";
import Header from "../Components/Header";
import NursingDonationSection from "../Components/NursingDonationSection";
import NursingDetails from "../Components/NursingDetails";
import Footer from "../Components/Footer";

const NursingDonation = () => (
  <>
    <Header />
    <main>
      <NursingDonationSection />
      <NursingDetails />
    </main>
    <Footer />
  </>
);

export default NursingDonation;
