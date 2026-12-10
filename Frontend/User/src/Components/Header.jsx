import React, { useEffect, useRef, useState } from "react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { ChevronDown, Menu, X, Radio } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { TRUST_INFO } from "../config/trustInfo";

import Select from "./Select";
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sevaOpen, setSevaOpen] = useState(false);
  const sevaRef = useRef(null);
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

  // Close menus on route change, outside click and Escape.
  useEffect(closeAllMenus, [location.pathname]);
  useEffect(() => {
    const onDown = (e) => sevaRef.current && !sevaRef.current.contains(e.target) && setSevaOpen(false);
    const onKey = (e) => e.key === "Escape" && closeAllMenus();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const linkBase = "block px-4 py-3 lg:px-3 lg:py-2 text-[0.9375rem] font-medium whitespace-nowrap border-b border-rule lg:border-0 lg:rounded-lg hover:text-accent lg:hover:bg-orange-50";
  const social = "inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-2 hover:bg-orange-50 hover:text-accent";

  return (
    <header className="w-full bg-paper text-ink">
      {/* Official trust details, kept for Google and compliance */}
      <div className="w-full band-saffron text-xs">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>
              <span className="text-white/75">{t("footer.regNumber") || "Reg No:"}</span>{" "}
              <span className="tabular-nums">{TRUST_INFO.regNumber}</span>
            </span>
            <span>
              <span className="text-white/75">{t("header.panNumber") || "PAN:"}</span>{" "}
              <span className="tabular-nums">{TRUST_INFO.panNumber}</span>
            </span>
            <span>
              <span className="text-white/75">{t("header.charityId") || "Charity ID:"}</span>{" "}
              <span className="tabular-nums">{TRUST_INFO.charityId}</span>
            </span>
            <a href={`mailto:${TRUST_INFO.officialEmail}`} className="hover:text-white hover:underline">
              <span className="text-white/75">{t("header.officialEmail") || "Email:"}</span>{" "}
              <span className="underline underline-offset-2">{TRUST_INFO.officialEmail}</span>
            </a>
          </div>
          <Link to="/non-discrimination-policy" className="hidden sm:inline underline underline-offset-2 hover:text-white hover:underline">
            {t("footer.nonDiscrimination") || "Non-Discrimination Policy"}
          </Link>
        </div>
      </div>

      {/* Masthead bar: the mark at the edge, the destinations, the live darshan */}
      <nav aria-label="Main" className="relative z-50 bg-paper border-b border-rule shadow-sm">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16 flex items-center justify-between gap-4 min-h-[76px]">
          <Link to="/" aria-label={t("footer.trustName") || "Shri Ambika Niketan Trust"} className="flex items-center gap-3 shrink-0 py-2">
            <img src="/Ambikaniketanlogo.png" alt="" width="56" height="56" className="h-12 w-12 md:h-14 md:w-14" />
            <img src="/sau nu karo kalyan.png" alt="" width="160" height="24" className="hidden sm:block h-5 md:h-6 w-auto" />
          </Link>

          <div
            className={`${menuOpen ? "flex" : "hidden"} lg:flex flex-col lg:flex-row lg:items-center absolute lg:static top-full left-0 w-full lg:w-auto bg-paper border-b border-rule shadow-lg lg:shadow-none lg:border-0 lg:gap-1`}
          >
            {menuItems.map((item, i) =>
              item.isDropdown ? (
                <div key={i} className="relative" ref={sevaRef}>
                  <button
                    type="button"
                    aria-expanded={sevaOpen}
                    aria-haspopup="true"
                    onClick={handleToggleSeva}
                    className={`${linkBase} w-full lg:w-auto flex items-center justify-between gap-1 ${isSevaActive ? "text-accent" : ""}`}
                  >
                    {item.name}
                    <ChevronDown size={16} aria-hidden="true" className={sevaOpen ? "rotate-180" : ""} />
                  </button>
                  {sevaOpen && (
                    <div className="lg:absolute lg:top-full lg:left-0 lg:mt-2 lg:w-64 bg-paper lg:rounded-xl lg:border lg:border-rule lg:shadow-lg lg:p-1" style={{ zIndex: "var(--z-dropdown)" }}>
                      {sevaItems.map((sub, j) => (
                        <Link
                          key={j}
                          to={sub.path}
                          onClick={closeAllMenus}
                          aria-current={location.pathname === sub.path ? "page" : undefined}
                          className={`block px-8 lg:px-3 py-2.5 lg:rounded-lg border-b border-rule last:border-0 lg:border-0 hover:bg-orange-50 hover:text-accent ${location.pathname === sub.path ? "text-accent" : ""}`}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={i}
                  to={item.path}
                  onClick={closeAllMenus}
                  aria-current={location.pathname === item.path ? "page" : undefined}
                  className={`${linkBase} ${location.pathname === item.path ? "text-accent lg:bg-orange-50" : ""}`}
                >
                  {item.name}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <label className="sr-only" htmlFor="site-language">{t("header.language") || "Language"}</label>
            <Select size="sm" align="right"
              id="site-language"
              onChange={handleLanguageChange}
              value={(i18n.resolvedLanguage || i18n.language || "en").slice(0, 2)}
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="gu">ગુજરાતી</option>
            </Select>
            <Link
              to="/live"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-error px-3 text-sm font-bold text-paper hover:bg-red-700"
            >
              <Radio size={16} aria-hidden="true" /> <span>{t("header.live")}</span>
            </Link>
            <div className="hidden xl:flex items-center">
              <a href="https://www.instagram.com/shriambikaniketantrust" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={social}>
                <FaInstagram size={20} aria-hidden="true" />
              </a>
              <a href="https://www.facebook.com/shriambikaniketansurat" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={social}>
                <FaFacebook size={20} aria-hidden="true" />
              </a>
              <a href="https://www.youtube.com/@ambikaniketansurat" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className={social}>
                <FaYoutube size={20} aria-hidden="true" />
              </a>
            </div>
            <button
              type="button"
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-orange-50"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
