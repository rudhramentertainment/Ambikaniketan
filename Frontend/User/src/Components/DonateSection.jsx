import React from "react";
import { Link, useLocation } from "react-router-dom";

const DonateSection = () => {
  const location = useLocation();

  // ✅ Map page route → donation route
  const donationRoutes = {
    "/gaushala": "/gaushaladonation",
    "/oldagehome": "/oldagehomedonation",
    "/school": "/schooldonation",
    "/eyehospital": "/eyehospitaldonation",
    "/physiotherapy": "/physiotherapydonation",
    "/nursinghospital": "/nursinghospitaldonation",
  };

  // ✅ Find the matching donation page
  const donationLink = donationRoutes[location.pathname] || "/";

  return (
    <section className="bg-orange-600 py-12 flex justify-center items-center">
      <Link to={donationLink}>
        <button className="bg-[#f9f0dc] text-red-900 px-6 py-3 text-base sm:text-lg font-medium rounded-md shadow hover:bg-[#f3e6c9] transition duration-300">
          Donate Now
        </button>
      </Link>
    </section>
  );
};

export default DonateSection;
