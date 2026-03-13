// src/components/Sidebar.jsx
import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Video,
  Images,
  Calendar,
  Users,
  Heart,
  User,
  Lock,
  LogOut,
  ChevronDown,
  ChevronRight,
  X,
  UserCog,
  ListChecks,
   Mail,
} from "lucide-react";
import api from "../api.js";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext";
import { hasAccess } from "../utils/acl";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  if (!user) return null;

  // ✅ Use enum keys for permission checks
  const menuItems = [
    { key: "Dashboard", name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { key: "HomeVideo", name: "Home Video", icon: Video, path: "/home-video" },
    {
      key: "Gallery",
      name: "Gallery",
      icon: Images,
      hasSubmenu: true,
      submenu: [
        { key: "Gaushala", name: "Gaushala", path: "/gaushala" },
        { key: "Vriddhashram", name: "Vriddhashram", path: "/vriddhashram" },
        { key: "EyeHospital", name: "Eye Hospital", path: "/eye-hospital" },
        { key: "School", name: "School", path: "/school" },
        { key: "Physiotherapy", name: "Physiotherapy", path: "/physio" },
        { key: "Nursing", name: "Nursing Hospital", path: "/Nursing" },
      ],
    },
    { key: "Events", name: "Events", icon: Calendar, path: "/events" },
    { key: "UserInformation", name: "User Information", icon: Users, path: "/users" },
    { key: "Donations", name: "Donations", icon: Heart, path: "/donations" },
    { key: "Message", name: "User Messages", icon: Mail, path: "/message" },
    { key: "Admin", name: "Admin", icon: UserCog, path: "/admin" },
    { key: "Profile", name: "Profile", icon: User, path: "/profile" },
    { key: "UpdatePassword", name: "Update Password", icon: Lock, path: "/update-password" },
    { key: "LoginSessions", name: "Login Sessions", icon: ListChecks, path: "/login-sessions" },
    
  ];

  const { setUser, refreshUser } = useContext(AuthContext);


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
    setUser(null);

    toast.success("Logged out successfully");

    // optional: refresh after logout to reset state
    await refreshUser();

    navigate("/");
  } catch (err) {
    toast.error("Failed to logout. Please try again.");
  }
};

  return (
    <div
      className={`fixed left-0 top-0 z-30 h-full w-64 bg-white shadow-lg transform transition-transform lg:translate-x-0 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between p-4 lg:hidden">
        <h2 className="text-lg font-bold">Menu</h2>
        <button onClick={() => setSidebarOpen(false)}>
          <X size={20} />
        </button>
      </div>

      <nav className="mt-4 px-4 flex flex-col justify-between h-[calc(100%-4rem)]">
        <ul className="space-y-2">
          {menuItems.map((item, i) => {
            if (item.hasSubmenu) {
              // ✅ Only show gallery if "Gallery" is in allowed sections (or "All")
              if (!hasAccess(user, "Gallery")) return null;
              const allowedSubmenu = item.submenu.filter((sub) =>
                hasAccess(user, "Gallery") || hasAccess(user, sub.key)
              );

              if (allowedSubmenu.length === 0) return null;

              return (
                <li key={i}>
                  <button
                    onClick={() => setGalleryOpen(!galleryOpen)}
                    className={`flex w-full items-center justify-between px-4 py-2 rounded-lg text-sm font-medium ${
                      galleryOpen
                        ? "bg-red-900 text-white"
                        : "hover:bg-red-50 hover:text-red-900 text-gray-700"
                    }`}
                  >
                    <div className="flex items-center">
                      <item.icon size={18} className="mr-2" />
                      {item.name}
                    </div>
                    {galleryOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </button>

                  {galleryOpen && (
                    <ul className="ml-6 mt-2 space-y-1">
                      {allowedSubmenu.map((sub, j) => (
                        <li key={j}>
                          <Link
                            to={sub.path}
                            onClick={() => setSidebarOpen(false)}
                            className={`w-full block px-4 py-2 rounded-lg text-sm ${
                              location.pathname === sub.path
                                ? "bg-red-800 text-white"
                                : "hover:bg-red-50 hover:text-red-800 text-gray-600"
                            }`}
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            } else if (hasAccess(user, item.key)) {
              return (
                <li key={i}>
                  <Link
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex w-full items-center px-4 py-2 rounded-lg text-sm font-medium ${
                      location.pathname === item.path
                        ? "bg-red-900 text-white"
                        : "hover:bg-red-50 hover:text-red-900 text-gray-700"
                    }`}
                  >
                    <item.icon size={18} className="mr-2" />
                    {item.name}
                  </Link>
                </li>
              );
            }
            return null;
          })}
        </ul>

        <button
          onClick={handleLogout}
          className="flex items-center px-4 py-3 mt-4 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-800"
        >
          <LogOut size={18} className="mr-2" />
          Logout
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
