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
    <section className=" py-12 flex justify-center items-center">
      <Link to={donationLink}>
        <button className="bg-orange-400 text-white px-6 py-3 text-base sm:text-lg font-medium rounded-md shadow hover:bg-orange-500 transition duration-300">
          Donate Now
        </button>
      </Link>
    </section>
  );
};

export default DonateSection;
