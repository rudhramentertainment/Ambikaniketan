// src/middleware/ProtectedRoute.jsx
import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { hasAccess, SECTION_CONFIG } from "../utils/acl";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-600">
        Checking authentication...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  // ✅ Find which enum key matches this path
  const matchedKey = Object.keys(SECTION_CONFIG).find(
    (key) => SECTION_CONFIG[key].path === location.pathname
  );

  if (matchedKey && !hasAccess(user, matchedKey)) {
    return <Navigate to="/403" replace />;
  }

  return children;
};

export default ProtectedRoute;
