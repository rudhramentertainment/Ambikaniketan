import React, { useState } from "react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { BsBroadcastPin } from "react-icons/bs";
import { HiMenu, HiX } from "react-icons/hi";
import {Link} from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Top Header with Background */}
      <div
        className="w-full relative flex flex-col items-center justify-center bg-cover"
        style={{
          backgroundImage: `url('/bgheader.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Logo */}
        <img
          src="/Ambikaniketanlogo.png"
          alt="Logo"
          className="h-16 w-16 mt-3 md:h-20 md:w-20"
        />

        {/* Tagline */}
        <img
          src="/sau nu karo kalyan.png"
          alt="Tagline"
          className="h-5 mt-1 md:h-6"
        />
      </div>

      {/* Navbar Section */}
      <nav className="relative bg-gradient-to-r from-orange-500 via-orange-400 to-orange-400 text-white shadow-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-2">
          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-7 font-semibold ml-2">
            <li className="cursor-pointer hover:text-yellow-200"><Link to='/'>Home</Link></li>
            <li className="cursor-pointer hover:text-yellow-200" ><Link to='/about'>About Us</Link></li>
            <li className="cursor-pointer hover:text-yellow-200"><Link to='/gallery'>Gallery</Link></li>
            <li className="cursor-pointer hover:text-yellow-200"><Link to='/gaushala'>Gaushala</Link></li>
            <li className="cursor-pointer hover:text-yellow-200"><Link to='/oldagehome'>OldAgeHome</Link></li>
            <li className="cursor-pointer hover:text-yellow-200"><Link to='/school'>School</Link></li>
            <li className="cursor-pointer hover:text-yellow-200"><Link to='/eyehospital'>Eye Hospital</Link></li>
          </ul>

          {/* Right Section */}
          <div className="flex items-center space-x-3">
            <span className="hidden md:block font-semibold text-sm">
              Registration Number
            </span>
            <button className="flex items-center space-x-1 bg-red-600 px-3 py-1 rounded-md font-semibold text-sm hover:bg-red-700">
              <BsBroadcastPin /> <span>LIVE</span>
            </button>
            <FaInstagram className="text-xl cursor-pointer hover:text-pink-400" />
            <FaFacebook className="text-xl cursor-pointer hover:text-blue-400" />
            <FaYoutube className="text-xl cursor-pointer hover:text-red-500" />
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button onClick={() => setOpen(!open)}>
              {open ? <HiX size={28} /> : <HiMenu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {open && (
          <div className="absolute left-0 right-0 top-full w-full max-h-[50vh] bg-orange-500 text-white font-semibold shadow-lg z-50">
            {/* Menu Items */}
            <div className="px-6 py-4 space-y-3">
              <div className="cursor-pointer hover:text-yellow-200">Home</div>
              <div className="cursor-pointer hover:text-yellow-200">About Us</div>
              <div className="cursor-pointer hover:text-yellow-200">Visitors’ Guide</div>
              <div className="cursor-pointer hover:text-yellow-200">Gallery</div>
              <div className="cursor-pointer hover:text-yellow-200">Social Services</div>
              <div className="cursor-pointer hover:text-yellow-200">Events</div>
              <div className="cursor-pointer hover:text-yellow-200">Donations</div>
              <div className="cursor-pointer hover:text-yellow-200">Contact</div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
