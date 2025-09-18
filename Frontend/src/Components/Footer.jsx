import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#8D2032] text-yellow-400">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl py-10">
        {/* Top Grid */}
        <div className="grid md:grid-cols-3 gap-10 text-center md:text-left">
          {/* Column 1 */}
          <div>
            <h3 className="font-semibold underline underline-offset-4 mb-4 text-lg">
              Policies
            </h3>
            <ul className="space-y-2 text-base">
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Donation Policy</a></li>
              <li><a href="#" className="hover:text-white">Site Map</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="font-semibold underline underline-offset-4 mb-4 text-lg">
              Our Subsidiaries
            </h3>
            <ul className="space-y-2 text-base">
              <li><a href="#" className="hover:text-white">Gaushala</a></li>
              <li><a href="#" className="hover:text-white">Old Age Home</a></li>
              <li><a href="#" className="hover:text-white">School</a></li>
              <li><a href="#" className="hover:text-white">Eye Hospital</a></li>
              <li><a href="#" className="hover:text-white">Physiotherapy Center</a></li>
              <li><a href="#" className="hover:text-white">Nursing</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="font-semibold underline underline-offset-4 mb-4 text-lg">
              Our Subsidiaries
            </h3>
            <ul className="space-y-2 text-base">
              <li><a href="#" className="hover:text-white">Gaushala</a></li>
              <li><a href="#" className="hover:text-white">Old Age Home</a></li>
              <li><a href="#" className="hover:text-white">School</a></li>
              <li><a href="#" className="hover:text-white">Eye Hospital</a></li>
              <li><a href="#" className="hover:text-white">Physiotherapy Center</a></li>
              <li><a href="#" className="hover:text-white">Nursing</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider + Bottom Copyright */}
      <div className="border-t border-yellow-400 text-center py-4 text-sm md:text-base">
        Copyright © Shri Ambika Niketan Trust, Surat. All Rights Reserved. | 
        Designed by : <span className="font-semibold">Aghhori</span> Powered By{" "}
        <span className="font-semibold">Rudhham</span>
      </div>
    </footer>
  );
};

export default Footer;
