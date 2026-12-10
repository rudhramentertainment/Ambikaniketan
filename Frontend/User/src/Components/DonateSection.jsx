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
    <section className="bg-paper py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <div className="border-t border-rule pt-8">
          <Link
            to={donationLink}
            className="inline-flex items-center min-h-12 px-8 btn-primary font-bold text-lg active:translate-y-px"
          >
            Donate Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DonateSection;
