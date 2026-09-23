import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaHeart,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { TRUST_INFO } from "../config/trustInfo";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="relative overflow-hidden text-white">
      {/* Background Image with Overlay - Responsive */}
      {/* Mobile Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden"
        style={{
          backgroundImage: `url('/temple.png')`,
        }}
      ></div>

      {/* Desktop Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat hidden md:block"
        style={{
          backgroundImage: `url('/bgtemple.png')`,
        }}
      ></div>

      {/* Lighter Gradient Overlay for better background visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#8D2032]/80 via-[#8D2032]/80 to-[#8D2032]/80"></div>

      {/* Main Content */}
      <div className="relative container mx-auto px-6 md:px-12 max-w-7xl py-12">
        {/* Top Section - Mobile: Single Column, Desktop: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10 text-left">

          {/* Column 1: Logo and About */}
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-3 uppercase tracking-wide">
              {t("footer.trustName")}
            </h2>
            <p className="text-white/90 text-sm leading-relaxed mb-6">
              {t("footer.tagline")}
            </p>

            {/* Social Media Icons - Colorful with Brand Colors */}
            <div className="flex space-x-3">
              {/* Facebook - Blue */}
              <a
                href="https://www.facebook.com/shriambikaniketansurat"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1877F2] hover:bg-[#0d5dbf] text-white transition-all duration-300 p-3 rounded-full shadow-lg hover:scale-110"
                aria-label="Facebook"
              >
                <FaFacebookF size={20} />
              </a>

              {/* Instagram - Gradient Pink/Purple */}
              <a
                href="https://www.instagram.com/shriambikaniketantrust"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#FD1D1D] hover:opacity-90 text-white transition-all duration-300 p-3 rounded-full shadow-lg hover:scale-110"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>

              {/* YouTube - Red */}
              <a
                href="https://www.youtube.com/@ambikaniketansurat"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FF0000] hover:bg-[#cc0000] text-white transition-all duration-300 p-3 rounded-full shadow-lg hover:scale-110"
                aria-label="YouTube"
              >
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Policies */}
          <div>
            <h3 className="font-bold text-white mb-4 text-base md:text-lg uppercase tracking-wide">
              {t("footer.policies")}
            </h3>
            <ul className="space-y-2 text-sm md:text-base text-white/90">
              <li><Link to="/terms" className="hover:text-white hover:underline transition">{t("footer.terms")}</Link></li>
              <li><Link to="/privacy" className="hover:text-white hover:underline transition">{t("footer.privacy")}</Link></li>
              <li><Link to="/donation-policy" className="hover:text-white hover:underline transition">{t("footer.donationPolicy")}</Link></li>
              <li><Link to="/non-discrimination-policy" className="hover:text-white hover:underline transition text-yellow-300 font-medium">{t("footer.nonDiscrimination") || "Non-Discrimination Policy"}</Link></li>
              <li><Link to="/sitemap" className="hover:text-white hover:underline transition">{t("footer.siteMap")}</Link></li>
            </ul>
          </div>

          {/* Column 3: Our Subsidiaries */}
          <div>
            <h3 className="font-bold text-white mb-4 text-base md:text-lg uppercase tracking-wide">
              {t("footer.subsidiaries")}
            </h3>
            <ul className="space-y-2 text-sm md:text-base text-white/90">
              <li><Link to="/gaushala" className="hover:text-white hover:underline transition">{t("footer.gaushala")}</Link></li>
              <li><Link to="/oldagehome" className="hover:text-white hover:underline transition">{t("footer.oldAgeHome")}</Link></li>
              <li><Link to="/school" className="hover:text-white hover:underline transition">{t("footer.school")}</Link></li>
              <li><Link to="/eyehospital" className="hover:text-white hover:underline transition">{t("footer.eyeHospital")}</Link></li>
              <li><Link to="/physiotherapy" className="hover:text-white hover:underline transition">{t("footer.physioCenter")}</Link></li>
              <li><Link to="/nursinghospital" className="hover:text-white hover:underline transition">{t("footer.nursing")}</Link></li>
            </ul>
          </div>

          {/* Column 4: Important Links (Donations) */}
          <div>
            <h3 className="font-bold text-white mb-4 text-base md:text-lg uppercase tracking-wide">
              {t("footer.importantLinks")}
            </h3>
            <ul className="space-y-2 text-sm md:text-base text-white/90">
              <li><Link to="/donate" className="hover:text-white hover:underline transition">{t("footer.donations")}</Link></li>
              <li><Link to="/gaushaladonation" className="hover:text-white hover:underline transition">{t("footer.donateGaushala")}</Link></li>
              <li><Link to="/oldagehomedonation" className="hover:text-white hover:underline transition">{t("footer.donateOldAge")}</Link></li>
              <li><Link to="/schooldonation" className="hover:text-white hover:underline transition">{t("footer.donateSchool")}</Link></li>
              <li><Link to="/eyehospitaldonation" className="hover:text-white hover:underline transition">{t("footer.donateEye")}</Link></li>
              <li><Link to="/physiotherapydonation" className="hover:text-white hover:underline transition">{t("footer.donatePhysio")}</Link></li>
              <li><Link to="/nursinghospitaldonation" className="hover:text-white hover:underline transition">{t("footer.donateNursing")}</Link></li>
            </ul>
          </div>
        </div>

        {/* Legal & Trust Transparency Box for Google & Verification */}
        <div className="mt-10 bg-black/30 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-left shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            <div>
              <span className="text-yellow-300 font-bold uppercase tracking-wider block mb-1 text-[11px]">
                {t("footer.regNumber") || "Trust Registration"}
              </span>
              <span className="font-mono text-sm text-white font-bold">{TRUST_INFO.regNumber}</span>
              <p className="text-[11px] text-white/80 mt-1 leading-snug">{TRUST_INFO.regAct}</p>
            </div>
            <div>
              <span className="text-yellow-300 font-bold uppercase tracking-wider block mb-1 text-[11px]">
                {t("footer.panNumber") || "Trust PAN Number"}
              </span>
              <span className="font-mono text-sm text-white font-bold tracking-wider">{TRUST_INFO.panNumber}</span>
              <p className="text-[11px] text-white/80 mt-1 leading-snug">{t("footer.charitableStatus") || "Registered Public Charitable Trust"}</p>
              <p className="text-[11px] text-yellow-300/90 font-semibold mt-1">{t("footer.charityId") || "Charity ID:"} <span className="font-mono text-white">{TRUST_INFO.charityId}</span></p>
            </div>
            <div>
              <span className="text-yellow-300 font-bold uppercase tracking-wider block mb-1 text-[11px]">
                {t("footer.officialEmail") || "Official Email"}
              </span>
              <a href={`mailto:${TRUST_INFO.officialEmail}`} className="text-sm text-white font-bold hover:underline hover:text-yellow-200 block break-all">
                {TRUST_INFO.officialEmail}
              </a>
              <p className="text-[11px] text-white/80 mt-1 leading-snug">{t("footer.adminContact") || "Official Administrative Contact"}</p>
            </div>
            <div>
              <span className="text-yellow-300 font-bold uppercase tracking-wider block mb-1 text-[11px]">
                {t("footer.equalOpportunityTitle") || "Equal Opportunity & Inclusion"}
              </span>
              <p className="text-[11px] text-white/90 leading-relaxed">
                {t("footer.equalOpportunityDesc") || "Charitable healthcare, elderly care, and education serving all people without discrimination."}
              </p>
              <Link to="/non-discrimination-policy" className="inline-block text-[11px] text-yellow-300 hover:text-white underline mt-1 font-semibold">
                {t("footer.readPolicyLink") || "Read Non-Discrimination Policy →"}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Divider Line */}
      <div className="relative border-t border-white/30"></div>

      {/* Bottom Copyright Section */}
      <div className="relative py-6 px-6 text-center text-xs md:text-sm text-white/90">
        <p className="mb-1">
          {t("footer.copyright")}
        </p>
        <p className="mb-1">{t("footer.allRightsReserved")}</p>
        <p className="mt-2">
          {t("footer.designedBy")} <span className="font-semibold text-white">AGHHORI</span>
        </p>
        <p>
          {t("footer.poweredBy")} <span className="font-semibold text-white">RUDHRAM</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
