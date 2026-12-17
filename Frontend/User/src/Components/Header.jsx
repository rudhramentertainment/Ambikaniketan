import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronDown, Menu, X, Radio, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { TRUST_INFO } from "../config/trustInfo";
import LanguageMenu from "./ui/LanguageMenu";
import { motion, useReducedMotion } from "motion/react";

export const SOCIALS = [
  { href: "https://www.instagram.com/shriambikaniketantrust", label: "Instagram", Icon: FaInstagram },
  { href: "https://www.facebook.com/shriambikaniketansurat", label: "Facebook", Icon: FaFacebookF },
  { href: "https://www.youtube.com/@ambikaniketansurat", label: "YouTube", Icon: FaYoutube },
];


const Header = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sevaOpen, setSevaOpen] = useState(false);
  const sevaRef = useRef(null);

  const sevaItems = [
    { name: t("header.sevaItems.oldAgeHome"), path: "/oldagehome" },
    { name: t("header.sevaItems.eyeHospital"), path: "/eyehospital" },
    { name: t("header.sevaItems.physiotherapy"), path: "/physiotherapy" },
    { name: t("header.sevaItems.gaushala"), path: "/gaushala" },
    { name: t("header.sevaItems.school"), path: "/school" },
    { name: t("header.sevaItems.nursingSchool"), path: "/nursinghospital" },
  ];
  const links = [
    { name: t("header.home"), path: "/" },
    { name: t("header.aboutUs"), path: "/about" },
    { name: t("header.gallery"), path: "/gallery" },
  ];
  const isSevaActive = sevaItems.some((s) => location.pathname.startsWith(s.path));

  // Close menus on navigation.
  useEffect(() => {
    setMenuOpen(false);
    setSevaOpen(false);
  }, [location.pathname]);

  // Lock page scroll behind the mobile drawer; Escape closes everything.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && (setMenuOpen(false), setSevaOpen(false));
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Desktop dropdown: close on outside click. Not while the mobile drawer is open: its Seva list is outside sevaRef,
  // so this would close the list before the tap lands, breaking both the toggle and the links.
  useEffect(() => {
    if (!sevaOpen || menuOpen) return;
    const onDown = (e) => sevaRef.current && !sevaRef.current.contains(e.target) && setSevaOpen(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [sevaOpen, menuOpen]);

  // One pill slides to the hovered item and settles back on the current page when the pointer leaves.
  const [hovered, setHovered] = useState(null);
  const activeKey = isSevaActive ? "seva" : ["/contact", ...links.map((l) => l.path)].find((p) => location.pathname === p || (p !== "/" && location.pathname.startsWith(p)));
  const pillKey = hovered ?? activeKey;
  const reduce = useReducedMotion();
  // a plain function, not a component, so the pill is not remounted on every render
  const pill = (k) =>
    pillKey === k ? (
      <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-ink/[0.04]" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }} aria-hidden="true" />
    ) : null;
  // Same sliding pill inside the Seva dropdown; it rests on the current seva page, if any.
  const [subHovered, setSubHovered] = useState(null);
  const subKey = subHovered ?? sevaItems.find((s) => location.pathname.startsWith(s.path))?.path;
  const subPill = (k) =>
    subKey === k ? (
      <motion.span layoutId="nav-sub-pill" className={`absolute inset-0 -z-10 rounded-xl ${subHovered ? "bg-ink/[0.04]" : "bg-blush"}`} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 36 }} aria-hidden="true" />
    ) : null;
  const navItem = (k) => ({ onMouseEnter: () => setHovered(k), onFocus: () => setHovered(k) });
  const navCls = ({ isActive }) =>
    `relative isolate whitespace-nowrap px-3 py-2 text-base font-semibold transition-colors rounded-full ${isActive ? "text-ink" : "text-body hover:text-ink"}`;


  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        {t("ui.skipToContent")}
      </a>

      {/* Announcement / compliance bar */}
      <div className="bg-maroon text-[0.75rem] text-white/80">
        <div className="container-wide flex h-9 items-center justify-center gap-4 md:justify-between">
          <div className="no-scrollbar flex min-w-0 items-center gap-4 overflow-x-auto whitespace-nowrap">
            <span>
              <span className="text-white/70">{t("footer.regNumber")}</span> <span className="font-semibold text-white">{TRUST_INFO.regNumber}</span>
            </span>
            <span className="hidden sm:inline">
              <span className="text-white/70">{t("header.panNumber")}</span> <span className="font-semibold text-white">{TRUST_INFO.panNumber}</span>
            </span>
            <span>
              <span className="text-white/70">{t("header.charityId")}</span> <span className="font-semibold text-white">{TRUST_INFO.charityId}</span>
            </span>
            <a href={`mailto:${TRUST_INFO.officialEmail}`} className="hidden items-center gap-1.5 hover:text-white lg:inline-flex">
              <Mail size="0.8125rem" aria-hidden="true" /> {TRUST_INFO.officialEmail}
            </a>
          </div>
          <div className="hidden shrink-0 items-center gap-4 md:flex">
            <Link to="/non-discrimination-policy" className="py-1.5 hover:text-white">{t("footer.nonDiscrimination")}</Link>
            <span className="-mr-2 flex items-center">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-8 w-8 place-items-center hover:text-white">
                  <Icon size="0.8125rem" />
                </a>
              ))}
            </span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="container-wide flex h-[4.5rem] items-center justify-between gap-4">
          <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label={t("footer.trustName")}>
            <img src="/Ambikaniketanlogo.png" alt="" className="h-11 w-11 shrink-0 object-contain md:h-12 md:w-12" />
            <span className="min-w-0 leading-tight lg:hidden xl:block">
              <span className="block text-[0.9375rem] leading-[1.15] font-extrabold tracking-tight text-balance text-ink max-[374px]:text-sm md:text-base md:leading-tight">Shri Ambika Niketan Trust</span>
              <span className="block text-xs font-semibold text-maroon">સૌનું કરો કલ્યાણ</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHovered(null)} onBlur={() => setHovered(null)}>
            {links.map((l) => (
              <NavLink key={l.path} to={l.path} end className={navCls} {...navItem(l.path)}>{pill(l.path)}{l.name}</NavLink>
            ))}
            <div
              ref={sevaRef}
              className="relative"
              onMouseEnter={() => setHovered("seva")}
              // mouse only: on touch, "enter" would open it and the same tap's click would close it again
              onPointerEnter={(e) => e.pointerType === "mouse" && setSevaOpen(true)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setSevaOpen(false)}
            >
              <button
                type="button"
                aria-expanded={sevaOpen}
                aria-controls="seva-menu"
                onClick={() => setSevaOpen((p) => !p)}
                onFocus={() => setHovered("seva")}
                className={`relative isolate flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-base font-semibold transition-colors ${isSevaActive ? "text-ink" : "text-body hover:text-ink"}`}
              >
                {pill("seva")}
                {t("header.seva")}
                <ChevronDown size="1rem" className={`transition-transform ${sevaOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              <div className={`absolute top-full left-1/2 w-64 -translate-x-1/2 pt-2 ${sevaOpen ? "block" : "hidden"}`}>
                <ul id="seva-menu" className="card p-2" onMouseLeave={() => setSubHovered(null)} onBlur={() => setSubHovered(null)}>
                  {sevaItems.map((s) => (
                    <li key={s.path}>
                      <NavLink
                        to={s.path}
                        onMouseEnter={() => setSubHovered(s.path)}
                        onFocus={() => setSubHovered(s.path)}
                        className={({ isActive }) =>
                          `relative isolate block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${isActive ? "text-brand-dark" : "text-body hover:text-ink"}`
                        }
                      >
                        {subPill(s.path)}
                        {s.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <NavLink to="/contact" className={navCls} {...navItem("/contact")}>{pill("/contact")}{t("header.contactUs")}</NavLink>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link to="/live" aria-label={t("ui.liveDarshan")} className="btn btn-outline btn-sm gap-1.5 px-3 hover:border-ink/30">
              <Radio size="1rem" className="text-brand" aria-hidden="true" /> {t("ui.live")}
            </Link>
            <LanguageMenu className="hidden sm:inline-flex" />
            <Link to="/donation" className="btn btn-primary btn-sm hidden sm:inline-flex">{t("ui.donateNow")}</Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t("ui.openMenu")}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink lg:hidden"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>
      <div id="main" tabIndex={-1} className="outline-none" />

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${menuOpen ? "" : "pointer-events-none"}`} aria-hidden={!menuOpen}>
        <div
          className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-menu-title"
          inert={menuOpen ? undefined : ""}
          className={`absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-5">
            <span id="mobile-menu-title" className="text-base font-extrabold text-ink">Shri Ambika Niketan Trust</span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label={t("ui.closeMenu")} className="grid h-11 w-11 place-items-center rounded-full border border-line">
              <X size={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
            {links.map((l) => (
              <NavLink key={l.path} to={l.path} end className={({ isActive }) => `block rounded-xl px-4 py-3.5 text-base font-semibold ${isActive ? "bg-blush text-brand-dark" : "text-ink"}`}>
                {l.name}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => setSevaOpen((p) => !p)}
              aria-expanded={sevaOpen}
              aria-controls="mobile-seva"
              className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${sevaOpen ? "bg-ink/[0.04]" : ""} ${isSevaActive ? "text-brand-dark" : "text-ink"}`}
            >
              {t("header.seva")}
              <ChevronDown size={18} className={`transition-transform duration-300 ${sevaOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {/* 0fr → 1fr slides the list open; once open, scroll so no item hides behind the footer */}
            <div
              id="mobile-seva"
              inert={sevaOpen ? undefined : ""}
              onTransitionEnd={(e) => e.target === e.currentTarget && sevaOpen && e.currentTarget.scrollIntoView({ block: "nearest", behavior: "smooth" })}
              className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${sevaOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <ul className="my-2 ml-4 border-l-2 border-line pl-2">
                  {sevaItems.map((s) => (
                    <li key={s.path}>
                      <NavLink to={s.path} className={({ isActive }) => `block rounded-xl px-4 py-3 text-base font-medium ${isActive ? "bg-blush text-brand-dark" : "text-body"}`}>
                        {s.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <NavLink to="/contact" className={({ isActive }) => `block rounded-xl px-4 py-3.5 text-base font-semibold ${isActive ? "bg-blush text-brand-dark" : "text-ink"}`}>
              {t("header.contactUs")}
            </NavLink>
            <NavLink to="/live" className={({ isActive }) => `flex items-center gap-2 rounded-xl px-4 py-3.5 text-base font-semibold ${isActive ? "bg-blush text-brand-dark" : "text-ink"}`}>
              <Radio size={18} className="text-brand" aria-hidden="true" /> {t("ui.liveDarshan")}
            </NavLink>
          </nav>
          <div className="space-y-4 border-t border-line p-5">
            <Link to="/donation" className="btn btn-primary w-full">{t("ui.donateNow")}</Link>
            <div className="flex items-center justify-between gap-3">
              <LanguageMenu up />
              <div className="flex gap-2">
                {SOCIALS.map(({ href, label, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full bg-canvas text-ink hover:bg-blush">
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
