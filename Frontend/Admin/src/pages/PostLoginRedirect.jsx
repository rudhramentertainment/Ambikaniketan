// src/pages/PostLoginRedirect.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import api from "../api.js";
import { getFirstAllowedPath } from "../utils/acl";

export default function PostLoginRedirect() {
  const navigate = useNavigate();
  const [state, setState] = useState({ loading: true, authed: false });

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/admin/me", { withCredentials: true });
        const admin = res.data?.admin;
        if (!admin) {
          setState({ loading: false, authed: false });
          return;
        }
        const target = getFirstAllowedPath(admin);
        navigate(target, { replace: true });
      } catch (e) {
        setState({ loading: false, authed: false });
      }
    })();
  }, [navigate]);

  if (state.loading) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-600">
        Finishing sign-in…
      </div>
    );
  }

  return <Navigate to="/" replace />;
}
