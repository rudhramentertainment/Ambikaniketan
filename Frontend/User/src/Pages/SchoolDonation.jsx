import React from "react";
import Header from "../Components/Header";
import SchoolDonationSection from "../Components/SchoolDonationSection";
import SchoolDetails from "../Components/SchoolDetails";
import Footer from "../Components/Footer";

const SchoolDonation = () => (
  <>
    <Header />
    <main>
      <SchoolDonationSection />
      <SchoolDetails />
    </main>
    <Footer />
  </>
);

export default SchoolDonation;
