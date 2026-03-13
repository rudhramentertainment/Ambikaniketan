
import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { FaPhoneAlt } from "react-icons/fa";
import HelpUs from "../Components/HelpUs";

const Donation = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <HelpUs />
            <Footer />
        </div>
    );
};

export default Donation;


