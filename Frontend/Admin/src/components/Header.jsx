import React, { useState, useEffect, useContext } from "react";
import { Bell, Menu, ChevronDown, User } from "lucide-react";
import api from "../api"; 
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext";

const Header = ({ setSidebarOpen }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [admin, setAdmin] = useState(null);
  const navigate = useNavigate();

  const { setUser, refreshUser } = useContext(AuthContext);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  // ✅ Fetch logged-in admin details from API
  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await api.get("/admin/me", { withCredentials: true });
        setAdmin(res.data.admin);
      } catch (err) {
        console.error("Failed to fetch admin details", err);
      }
    };
    fetchAdmin();
  }, []);

  // ✅ Fixed logout with confirmation + context clear
  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, logout",
    });

    if (!result.isConfirmed) return;

    try {
      await api.post("/admin/logout", {}, { withCredentials: true });
      localStorage.removeItem("admin_token");
      setUser(null); // ✅ Clear auth context
      await refreshUser(); // ✅ Refresh global user state

      toast.success("Logged out successfully");
      setShowUserDropdown(false);

      navigate("/login"); // ✅ Redirect to login
    } catch (err) {
      console.error("Logout failed", err);
      toast.error("Failed to logout. Please try again.");
    }
  };

  return (
    <header className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-4 py-3 lg:px-6">
        {/* Left Section */}
        <div className="flex items-center">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="mr-4 rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            <Menu size={20} />
          </button>

          {/* Logo and Title */}
          <div className="flex items-center">
            <img
              src="/Ambikaniketanlogo.png"
              alt="Trust Logo"
              className="h-10 w-10 rounded-full object-cover mr-3"
            />
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-gray-900">
                Shri Ambikaniketan Trust
              </h1>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Current Time */}
          <div className="hidden md:block text-sm font-medium text-gray-600">
            {formatTime(currentTime)}
          </div>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center space-x-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <User size={20} />
              <span className="hidden sm:block font-medium">
                {admin ? admin.username : "Loading..."}
              </span>
              <ChevronDown size={16} />
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <div className="p-3 border-b border-gray-200">
                  <p className="font-semibold text-gray-900">
                    {admin ? admin.username : "Trust Owner"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {admin ? admin.email : "admin@trust.org"}
                  </p>
                </div>
                <div className="py-2">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
