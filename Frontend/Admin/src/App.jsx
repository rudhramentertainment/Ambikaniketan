import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProtectedRoute from "./middleware/ProtectedRoute";
import { API_URL } from './env.js';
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
import Logout from "./pages/LoginSession";
import Admin from "./pages/Admin";
import Login from "./pages/Login";


// ✅ Wrapper so we can access location inside App
function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const isLoginPage = location.pathname === "/";

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar & Header only if NOT login */}
      {!isLoginPage && (
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      )}

      <div className={`flex-1 ${!isLoginPage ? "lg:ml-64" : ""}`}>

        {!isLoginPage && <Header setSidebarOpen={setSidebarOpen} />}
        <main className="p-6">
          <Routes>
            {/* Public Login Route */}
            <Route path="/" element={<Login />} />

            {/* ✅ Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/home-video"
              element={
                <ProtectedRoute>
                  <HomeVideo />
                </ProtectedRoute>
              }
            />
            <Route
              path="/gaushala"
              element={
                <ProtectedRoute>
                  <Gaushala />
                </ProtectedRoute>
              }
            />
            <Route
              path="/vriddhashram"
              element={
                <ProtectedRoute>
                  <Vriddhashram />
                </ProtectedRoute>
              }
            />
            <Route
              path="/eye-hospital"
              element={
                <ProtectedRoute>
                  <EyeHospital />
                </ProtectedRoute>
              }
            />
            <Route
              path="/school"
              element={
                <ProtectedRoute>
                  <School />
                </ProtectedRoute>
              }
            />
            <Route
              path="/events"
              element={
                <ProtectedRoute>
                  <Events />
                </ProtectedRoute>
              }
            />
            <Route
              path="/users"
              element={
                <ProtectedRoute>
                  <UserInfo />
                </ProtectedRoute>
              }
            />
            <Route
              path="/donations"
              element={
                <ProtectedRoute>
                  <Donations />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/update-password"
              element={
                <ProtectedRoute>
                  <UpdatePassword />
                </ProtectedRoute>
              }
            />
            <Route
              path="/logout"
              element={
                <ProtectedRoute>
                  <Logout />
                </ProtectedRoute>
              }
            />
            {/* Fallback */}
            <Route path="*" element={<h2>404 - Page Not Found</h2>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default AppWrapper;
