// src/context/AuthContext.jsx
import React, { createContext, useEffect, useState, useCallback } from "react";
import api from "../api.js";
import { shouldUseLocalStorageForAuth } from "../utils/detectBrowser";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const useLocal = shouldUseLocalStorageForAuth();

  // If current browser should NOT use localStorage, remove stale token on startup
  useEffect(() => {
    if (!useLocal) {
      try {
        localStorage.removeItem("admin_token");
        console.debug("Startup: removed stale admin_token (not using local storage)");
      } catch (e) {
        // ignore if localStorage unavailable
      }
    }
  }, [useLocal]);

  const fetchUser = useCallback(async () => {
    setLoading(true);
    try {
      const localToken = useLocal ? localStorage.getItem("admin_token") : null;

      const config = {
        withCredentials: true,
        headers: {},
      };

      if (localToken) config.headers.Authorization = `Bearer ${localToken}`;

      const res = await api.get("/admin/me", config);
      if (res.data?.admin) {
        setUser(res.data.admin);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("Auth fetch failed:", err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [useLocal]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, refreshUser: fetchUser, isAppleBrowser: useLocal }}
    >
      {children}
    </AuthContext.Provider>
  );
};
