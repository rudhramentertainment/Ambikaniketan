// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProtectedRoute from "./middleware/ProtectedRoute";

// Pages
import Dashboard from "./pages/Dashboard";
import HomeVideo from "./pages/HomeVideo";
import Gaushala from "./pages/Gaushala";
import Vriddhashram from "./pages/Vriddhashram";
import EyeHospital from "./pages/EyeHospital";
import School from "./pages/School";
import Events from "./pages/Events";
import UserInfo from "./pages/UserInfo";
import Donations from "./pages/Donations";
import Profile from "./pages/Profile";
import UpdatePassword from "./pages/UpdatePassword";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import LoginSession from "./pages/LoginSession";
import Physio from "./pages/physio.jsx";
import Nursing from "./pages/Nursing.jsx";
import PostLoginRedirect from "./pages/PostLoginRedirect";
import Forbidden from "./pages/Forbidden.jsx";
import { AuthProvider } from "./context/AuthContext";
import Message from "./pages/Message.jsx";

function AppWrapper() {
  return (
    <Router>
      <AuthProvider>
        <App />
      </AuthProvider>
    </Router>
  );
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const isLoginPage = location.pathname === "/";

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {!isLoginPage && (
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      )}

      <div className={`flex-1 ${!isLoginPage ? "lg:ml-64" : ""}`}>
        {!isLoginPage && <Header setSidebarOpen={setSidebarOpen} />}

        <main className="p-6">
          <Routes>
            {/* Public */}
            <Route path="/" element={<Login />} />
            <Route path="/post-login" element={<PostLoginRedirect />} />
            <Route path="/403" element={<Forbidden />} />

            {/* Protected */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/home-video" element={<ProtectedRoute><HomeVideo /></ProtectedRoute>} />
            <Route path="/gaushala" element={<ProtectedRoute><Gaushala /></ProtectedRoute>} />
            <Route path="/vriddhashram" element={<ProtectedRoute><Vriddhashram /></ProtectedRoute>} />
            <Route path="/eye-hospital" element={<ProtectedRoute><EyeHospital /></ProtectedRoute>} />
            <Route path="/school" element={<ProtectedRoute><School /></ProtectedRoute>} />
            <Route path="/physio" element={<ProtectedRoute><Physio /></ProtectedRoute>} />
            <Route path="/Nursing" element={<ProtectedRoute><Nursing /></ProtectedRoute>} />
            <Route path="/events" element={<ProtectedRoute><Events /></ProtectedRoute>} />
            <Route path="/users" element={<ProtectedRoute><UserInfo /></ProtectedRoute>} />
            <Route path="/donations" element={<ProtectedRoute><Donations /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/update-password" element={<ProtectedRoute><UpdatePassword /></ProtectedRoute>} />
            <Route path="/login-sessions" element={<ProtectedRoute><LoginSession /></ProtectedRoute>} />
            <Route path="/message" element={<ProtectedRoute><Message /></ProtectedRoute>} />

            {/* Fallback */}
            <Route path="*" element={<h2>404 - Page Not Found</h2>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default AppWrapper;
