import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#8D2032] text-yellow-400">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl py-10">
        {/* Top Grid */}
        <div className="grid md:grid-cols-3 gap-10 text-left">
          {/* Column 1 - Policies */}
          <div>
            <h3 className="font-semibold underline underline-offset-4 mb-4 text-lg">
              Policies
            </h3>
            <ul className="space-y-2 text-base">
              <li><Link to="#" className="hover:text-white">Terms & Conditions</Link></li>
              <li><Link to="#" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-white">Donation Policy</Link></li>
              <li><Link to="#" className="hover:text-white">Site Map</Link></li>
            </ul>
          </div>

          {/* Column 2 - Our Subsidiaries */}
          <div>
            <h3 className="font-semibold underline underline-offset-4 mb-4 text-lg">
              Our Subsidiaries
            </h3>
            <ul className="space-y-2 text-base">
              <li><Link to="/gaushala" className="hover:text-white">Gaushala</Link></li>
              <li><Link to="/oldagehome" className="hover:text-white">Old Age Home</Link></li>
              <li><Link to="/school" className="hover:text-white">School</Link></li>
              <li><Link to="/eyehospital" className="hover:text-white">Eye Hospital</Link></li>
              <li><Link to="/physiotherapy" className="hover:text-white">Physiotherapy Center</Link></li>
              <li><Link to="/nursinghospital" className="hover:text-white">Nursing</Link></li>
            </ul>
          </div>

          {/* Column 3 - Donation Section */}
          <div>
            <h3 className="font-semibold underline underline-offset-4 mb-4 text-lg">
              Donations
            </h3>
            <ul className="space-y-2 text-base">
              <li><Link to="/gaushaladonation" className="hover:text-white">Donate for Gaushala</Link></li>
              <li><Link to="/oldagehomedonation" className="hover:text-white">Donate for Old Age Home</Link></li>
              <li><Link to="/schooldonation" className="hover:text-white">Donate for School</Link></li>
              <li><Link to="/eyehospitaldonation" className="hover:text-white">Donate for Eye Hospital</Link></li>
              <li><Link to="/physiotherapydonation" className="hover:text-white">Donate for Physiotherapy</Link></li>
              <li><Link to="/nursinghospitaldonation" className="hover:text-white">Donate for Nursing</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider + Bottom Copyright */}
      <div className="border-t border-yellow-400 text-left py-4 text-sm md:text-base px-6">
       <center> Copyright © Shri Ambika Niketan Trust, Surat. All Rights Reserved. |
        Designed by : <span className="font-semibold">Aghhori</span> Powered By{" "}
        <span className="font-semibold">Rudhram</span></center>
      </div>
    </footer>
  );
};

export default Footer;
