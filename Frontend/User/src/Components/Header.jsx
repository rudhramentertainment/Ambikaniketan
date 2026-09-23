import React, { useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaAngleDown,
  FaAngleUp,
} from "react-icons/fa";
import { BsBroadcastPin } from "react-icons/bs";
import { HiMenu } from "react-icons/hi";
import { MdClose } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { TRUST_INFO } from "../config/trustInfo";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sevaOpen, setSevaOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  const menuItems = [
    { name: t("header.home"), path: "/" },
    { name: t("header.aboutUs"), path: "/about" },
    { name: t("header.gallery"), path: "/gallery" },
    { name: t("header.seva"), isDropdown: true },
    { name: t("header.contactUs"), path: "/contact" },
  ];

  const sevaItems = [
    { name: t("header.sevaItems.gaushala"), path: "/gaushala" },
    { name: t("header.sevaItems.oldAgeHome"), path: "/oldagehome" },
    { name: t("header.sevaItems.school"), path: "/school" },
    { name: t("header.sevaItems.eyeHospital"), path: "/eyehospital" },
    { name: t("header.sevaItems.physiotherapy"), path: "/physiotherapy" },
    { name: t("header.sevaItems.nursingSchool"), path: "/nursinghospital" },
  ];

  const isSevaActive = sevaItems.some((item) => location.pathname === item.path);

  const handleToggleSeva = () => setSevaOpen((prev) => !prev);
  const closeAllMenus = () => {
    setMenuOpen(false);
    setSevaOpen(false);
  };

  return (
    <header className="w-full">
      {/* Top Official Trust Info Bar for Google & Compliance */}
      <div className="w-full bg-[#6d1725] text-white/95 text-[11px] sm:text-xs py-1.5 px-3 sm:px-6 border-b border-white/10">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="flex items-center gap-1.5">
              <span className="font-semibold text-yellow-300">{t("footer.regNumber") || "Reg No:"}</span>
              <span className="font-mono bg-black/25 px-1.5 py-0.5 rounded font-medium">{TRUST_INFO.regNumber}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="font-semibold text-yellow-300">{t("header.panNumber") || "PAN:"}</span>
              <span className="font-mono bg-black/25 px-1.5 py-0.5 rounded font-medium tracking-wide">{TRUST_INFO.panNumber}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="font-semibold text-yellow-300">{t("header.charityId") || "Charity ID:"}</span>
              <span className="font-mono bg-black/25 px-1.5 py-0.5 rounded font-medium tracking-wide">{TRUST_INFO.charityId}</span>
            </span>
            <a
              href={`mailto:${TRUST_INFO.officialEmail}`}
              className="flex items-center gap-1 hover:text-yellow-200 transition-colors"
            >
              <span className="font-semibold text-yellow-300">{t("header.officialEmail") || "Email:"}</span>
              <span className="underline decoration-dotted">{TRUST_INFO.officialEmail}</span>
            </a>
          </div>
          <div className="flex items-center gap-3 ml-auto text-[11px]">
            <Link
              to="/non-discrimination-policy"
              className="hidden sm:inline-flex items-center text-yellow-200 hover:text-white underline font-medium"
            >
              {t("footer.nonDiscrimination") || "Non-Discrimination Policy"}
            </Link>
          </div>
        </div>
      </div>

      {/* Top strip */}
      <div className="w-full relative flex flex-col items-center justify-center header-bg">
        <Link to="/">
          <img
            src="/Ambikaniketanlogo.png"
            alt="Logo"
            className="h-16 w-16 mt-3 md:h-20 md:w-20"
          />
        </Link>
        <img
          src="/sau nu karo kalyan.png"
          alt="Tagline"
          className="h-5 mt-1 md:h-6"
        />
      </div>

      {/* Navbar */}
      <nav className="relative z-50 bg-gradient-to-r from-orange-500 via-orange-400 to-orange-400 text-white shadow-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-2">
          {/* Menu */}
          <div
            className={`flex-col md:flex-row md:flex ${menuOpen ? "flex" : "hidden"
              } absolute md:static top-full left-0 w-full md:w-auto bg-orange-500 md:bg-transparent font-semibold md:space-x-5`}
          >
            {menuItems.map((item, i) => (
              <React.Fragment key={i}>
                {item.isDropdown ? (
                  <div className="relative group">
                    <button
                      className={`w-full md:w-auto px-4 py-3 text-left hover:text-yellow-200 flex justify-between items-center border-b md:border-0 border-white/40 transition-colors ${isSevaActive ? "text-yellow-300 font-bold" : ""
                        }`}
                      onClick={handleToggleSeva}
                    >
                      {item.name}{" "}
                      <span className="ml-2">
                        {sevaOpen ? (
                          <FaAngleUp className="text-white" />
                        ) : (
                          <FaAngleDown className="text-white" />
                        )}
                      </span>
                    </button>

                    {/* Dropdown (under navbar for desktop, indented for mobile) */}
                    {sevaOpen && (
                      <div className="bg-orange-500 md:absolute md:top-full md:left-0 md:w-56 border-t border-white md:rounded-b-lg md:shadow-lg">
                        {sevaItems.map((sub, j) => (
                          <Link
                            key={j}
                            to={sub.path}
                            onClick={closeAllMenus}
                            className={`block px-6 md:px-4 py-2 pl-10 hover:bg-orange-600 text-white border-b md:border-0 border-white/20 transition-colors ${location.pathname === sub.path ? "bg-orange-600 text-yellow-300 font-bold" : ""
                              }`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    onClick={closeAllMenus}
                    className={`px-4 py-3 block hover:text-yellow-200 border-b md:border-0 border-white/40 transition-colors ${location.pathname === item.path ? "text-yellow-300 font-bold underline underline-offset-4 decoration-2" : ""
                      }`}
                  >
                    {item.name}
                  </Link>
                )}

                {/* Divider Line Between Items (only desktop view) */}
                {i !== menuItems.length - 1 && (
                  <div className="hidden md:block w-px h-6 bg-white/50 self-center"></div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-3">
            {/* Language Selector */}
            <select
              onChange={handleLanguageChange}
              value={i18n.language}
              className="bg-white/10 text-white text-sm font-semibold rounded-md px-2 py-1 outline-none focus:ring-1 focus:ring-white"
            >
              <option value="en" className="text-black">English</option>
              <option value="hi" className="text-black">हिन्दी</option>
              <option value="gu" className="text-black">ગુજરાતી</option>
            </select>

            <span className="hidden lg:block font-semibold text-xs xl:text-sm bg-white/10 px-2.5 py-1 rounded">
              {t("header.regNumber")} <span className="font-mono">{TRUST_INFO.regNumber}</span>
            </span>
            <Link to="/live">
              <button className="flex items-center space-x-1 bg-red-600 px-3 py-1 rounded-md font-semibold text-sm hover:bg-red-700">
                <BsBroadcastPin /> <span>{t("header.live")}</span>
              </button>
            </Link>
            <a
              href="https://www.instagram.com/shriambikaniketantrust"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="text-xl cursor-pointer hover:text-pink-300" />
            </a>
            <a
              href="https://www.facebook.com/shriambikaniketansurat"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook className="text-xl cursor-pointer hover:text-blue-300" />
            </a>
            <a
              href="https://www.youtube.com/@ambikaniketansurat"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube className="text-xl cursor-pointer hover:text-red-400" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button onClick={() => setMenuOpen((prev) => !prev)}>
              {menuOpen ? <MdClose size={30} /> : <HiMenu size={28} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

