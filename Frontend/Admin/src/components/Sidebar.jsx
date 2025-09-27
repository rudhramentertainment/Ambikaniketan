import React, { useState } from "react";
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
  UserCog
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Home Video", icon: Video, path: "/home-video" },
    {
      name: "Gallery",
      icon: Images,
      hasSubmenu: true,
      submenu: [
        { name: "Gaushala", path: "/gaushala" },
        { name: "Vriddhashram", path: "/vriddhashram" },
        { name: "Eye Hospital", path: "/eye-hospital" },
        { name: "School", path: "/school" },
      ],
    },
    { name: "Events", icon: Calendar, path: "/events" },
    { name: "User Information", icon: Users, path: "/users" },
    { name: "Donations", icon: Heart, path: "/donations" },
    { name: "Admin", icon: UserCog, path: "/admin" },
    { name: "Profile", icon: User, path: "/profile" },
    { name: "Update Password", icon: Lock, path: "/update-password" },
    { name: "Logout", icon: LogOut, path: "/logout" },
  ];

  return (
    <div
      className={`fixed left-0 top-0 z-30 h-full w-64 bg-white shadow-lg transform transition-transform lg:translate-x-0 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Mobile Header */}
      <div className="flex items-center justify-between p-4 lg:hidden">
        <h2 className="text-lg font-bold">Menu</h2>
        <button onClick={() => setSidebarOpen(false)}>
          <X size={20} />
        </button>
      </div>

      <nav className="mt-4 px-4">
        <ul className="space-y-2">
          {menuItems.map((item, i) => (
            <li key={i}>
              {item.hasSubmenu ? (
                <>
                  <button
                    onClick={() => setGalleryOpen(!galleryOpen)}
                    className={`flex w-full items-center justify-between px-4 py-2 rounded-lg text-sm font-medium ${
                      location.pathname.startsWith("/gaushala") ||
                      location.pathname.startsWith("/vriddhashram") ||
                      location.pathname.startsWith("/eye-hospital") ||
                      location.pathname.startsWith("/school")
                        ? "bg-red-900 text-white"
                        : "hover:bg-red-50 hover:text-red-900 text-gray-700"
                    }`}
                  >
                    <div className="flex items-center">
                      <item.icon size={18} className="mr-2" />
                      {item.name}
                    </div>
                    {galleryOpen ? (
                      <ChevronDown size={16} />
                    ) : (
                      <ChevronRight size={16} />
                    )}
                  </button>

                  {galleryOpen && (
                    <ul className="ml-6 mt-2 space-y-1">
                      {item.submenu.map((sub, j) => (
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
                </>
              ) : (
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
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
