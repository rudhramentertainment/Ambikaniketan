import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../api.js"; // axios instance with baseURL and withCredentials

const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get("/admin/me", { withCredentials: true });
        if (res.data?.admin) {
          setAuthenticated(true);
        } else {
          setAuthenticated(false);
        }
      } catch (err) {
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-600">
        Checking authentication...
      </div>
    );
  }

  return authenticated ? children : <Navigate to="/" replace />;
};

export default ProtectedRoute;
