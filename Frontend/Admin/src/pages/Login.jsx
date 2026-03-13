import React, { useContext, useState } from "react";
import { Lock, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import api from "../api"; // axios instance with baseURL
import { AuthContext } from "../context/AuthContext";
import { shouldUseLocalStorageForAuth } from "../utils/detectBrowser";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const { refreshUser } = useContext(AuthContext);

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  // Compute once and log (helps debug)
  const useLocal = shouldUseLocalStorageForAuth();
  console.debug("Auth storage decision — useLocal:", useLocal, "UA:", navigator.userAgent);

  try {
    // If current browser should NOT use localStorage, *ensure* any stale value is removed BEFORE login
    if (!useLocal) {
      try { localStorage.removeItem("admin_token"); } catch (er) { /* ignore */ }
    }

    const res = await api.post("/admin/login", formData, { withCredentials: true });

    // Only store token in localStorage for strict Safari/iOS case
    if (useLocal) {
      if (res.data?.token) {
        localStorage.setItem("admin_token", res.data.token);
        console.debug("Saved admin_token to localStorage (Safari/iOS fallback).");
      } else {
        console.debug("No token received from backend to save in localStorage.");
      }
    } else {
      // Guarantee we DON'T keep any token locally on non-Safari browsers
      try { localStorage.removeItem("admin_token"); } catch (er) {}
      console.debug("Ensured admin_token removed from localStorage (non-Safari).");
    }

    toast.success(res.data?.message || "Login successful 🎉");
    await refreshUser();
    navigate("/post-login", { replace: true });
  } catch (err) {
    console.error("Login error:", err);
    const msg = err.response?.data?.message || "Login failed. Please try again.";
    toast.error(msg);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Toaster position="top-center" />
      <div className="bg-white shadow-lg rounded-2xl w-full max-w-md p-6 sm:p-8">
        {/* Logo + Heading */}
        <div className="flex flex-col items-center mb-6 text-center">
          <img
            src="/Ambikaniketanlogo.png"
            alt="Trust Logo"
            className="h-16 sm:h-20 mb-3"
          />
          <h1 className="text-xl sm:text-2xl font-bold text-red-900">
            Shri Ambikaniketan Trust
          </h1>
          <p className="text-gray-600 text-sm mt-1">Admin Panel Login</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <div className="relative">
              <User
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                name="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm sm:text-base"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm sm:text-base"
                required
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-900 hover:bg-red-800 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm sm:text-base disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center text-gray-500 text-xs sm:text-sm mt-6">
          © {new Date().getFullYear()} Shri Ambikaniketan Trust. All Rights Reserved.
        </div>
      </div>
    </div>
  );
};

export default Login;
