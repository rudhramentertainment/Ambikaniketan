import React, { useState } from "react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { BsBroadcastPin } from "react-icons/bs";
import { HiMenu } from "react-icons/hi";
import { MdClose } from "react-icons/md";
import { Link } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sevaOpen, setSevaOpen] = useState(false);

  // ✅ Updated menu items
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "Seva", isDropdown: true },
    // { name: "About Bhartimayya", path: "/about-bhartimayya" }, // ✅ Added
    { name: "Contact Us", path: "/contact" }, // ✅ Added
    
  ];

  const sevaItems = [
    { name: "Gaushala", path: "/gaushala" },
    { name: "Old Age Home", path: "/oldagehome" },
    { name: "School", path: "/school" },
    { name: "Eye Hospital", path: "/eyehospital" },
    { name: "Physiotherapy", path: "/physiotherapy" },
    { name: "Nursing School", path: "/nursinghospital" },
  ];

  const handleToggleSeva = () => setSevaOpen((prev) => !prev);
  const closeAllMenus = () => {
    setMenuOpen(false);
    setSevaOpen(false);
  };

  return (
    <header className="w-full">
      {/* Top strip */}
      <div
        className="w-full relative flex flex-col items-center justify-center bg-cover"
        style={{
          backgroundImage: `url('/bgheader.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <img
          src="/Ambikaniketanlogo.png"
          alt="Logo"
          className="h-16 w-16 mt-3 md:h-20 md:w-20"
        />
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
            className={`flex-col md:flex-row md:flex ${
              menuOpen ? "flex" : "hidden"
            } absolute md:static top-full left-0 w-full md:w-auto bg-orange-500 md:bg-transparent md:space-x-7 font-semibold`}
          >
            {menuItems.map((item, i) =>
              item.isDropdown ? (
                <div key={i} className="relative">
                  <button
                    className="w-full md:w-auto px-4 py-2 text-left hover:text-yellow-200 flex justify-between items-center"
                    onClick={handleToggleSeva}
                  >
                    Seva{" "}
                    <span style={{ marginLeft: 8 }}>
                      {sevaOpen ? " ▲" : " ▼"}
                    </span>
                  </button>

                  {sevaOpen && (
                    <div className="flex flex-col bg-orange-500 md:absolute md:top-full md:left-0 md:w-56 md:rounded-lg md:shadow-lg">
                      {sevaItems.map((sub, j) => (
                        <Link
                          key={j}
                          to={sub.path}
                          onClick={closeAllMenus}
                          className="px-4 py-2 hover:bg-orange-600"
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
                  className="px-4 py-2 block hover:text-yellow-200"
                >
                  {item.name}
                </Link>
              )
            )}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-3">
            <span className="hidden md:block font-semibold text-sm">
              Registration Number  : <span>   A/2013/Surat</span>
            </span>
          <Link to='/live'>  <button className="flex items-center space-x-1 bg-red-600 px-3 py-1 rounded-md font-semibold text-sm hover:bg-red-700">
              <BsBroadcastPin /> <span>LIVE</span>
            </button></Link>
            <FaInstagram className="text-xl cursor-pointer hover:text-pink-300" />
            <FaFacebook className="text-xl cursor-pointer hover:text-blue-300" />
            <FaYoutube className="text-xl cursor-pointer hover:text-red-400" />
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
