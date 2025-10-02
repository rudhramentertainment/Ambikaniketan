// src/utils/acl.js



// ✅ Map database keys to paths and pretty display names
export const SECTION_CONFIG = {
  Dashboard: { path: "/dashboard", label: "Dashboard" },
  HomeVideo: { path: "/home-video", label: "Home Video" },
  Gallery: { path: "/gaushala", label: "Gallery" }, // default first gallery page
  Events: { path: "/events", label: "Events" },
  UserInformation: { path: "/users", label: "User Information" },
  Donations: { path: "/donations", label: "Donations" },
  Message: { path: "/message", label: "Message" },
  Admin: { path: "/admin", label: "Admin" },
  Profile: { path: "/profile", label: "Profile" },
  UpdatePassword: { path: "/update-password", label: "Update Password" },
  LoginSessions: { path: "/login-sessions", label: "Login Sessions" },
  All: { path: "/dashboard", label: "All" },
};

// ✅ Use enum keys instead of display names
export function hasAccess(user, sectionKey) {
  if (!user) return false;
  if (user.role === "superadmin") return true;
  if (!Array.isArray(user.sections)) return false;
  return user.sections.includes("All") || user.sections.includes(sectionKey);
}

export function getFirstAllowedPath(user) {
  if (!user) return "/";
  if (user.role === "superadmin" || user.sections.includes("All")) {
    return "/dashboard";
  }
  // return first section path based on SECTION_CONFIG order
  for (const key of Object.keys(SECTION_CONFIG)) {
    if (user.sections.includes(key)) return SECTION_CONFIG[key].path;
  }
  return "/403";
}
