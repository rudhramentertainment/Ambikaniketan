import React, { useEffect, useState } from 'react';
import { Monitor, Smartphone, Tablet, MapPin, Clock, LogOut, Shield, AlertTriangle, CheckCircle, Trash2 } from 'lucide-react';
import api from "../api.js";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

const LoginSession = () => {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const res = await api.get('/admin/sessions', { withCredentials: true });
      if (res.data.success) setSessions(res.data.data);
    } catch (err) {
      console.error('fetchSessions', err);
      toast.error("Failed to fetch sessions");
    }
  };

  const getDeviceIcon = (deviceTitle) => {
    const lower = deviceTitle?.toLowerCase() || '';
    if (lower.includes('mobile')) return Smartphone;
    if (lower.includes('tablet')) return Tablet;
    return Monitor;
  };

  const formatLastActive = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    if (diffInHours < 1) return 'Active now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    return `${Math.floor(diffInHours / 24)} days ago`;
  };

  const handleLogoutSession = async (sessionId) => {
    const result = await Swal.fire({
      title: "Logout Session?",
      text: "Are you sure you want to logout this session?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, logout"
    });

    if (!result.isConfirmed) return;

    try {
      await api.post(`/admin/sessions/${sessionId}/revoke`, {}, { withCredentials: true });
      toast.success("Session logged out successfully");
      fetchSessions();
    } catch (err) {
      console.error("logoutSession", err);
      toast.error("Failed to logout session");
    }
  };

  const handleLogoutAllOther = async () => {
    const result = await Swal.fire({
      title: "Logout All Other Sessions?",
      text: "This will logout all sessions except your current one.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, logout all"
    });

    if (!result.isConfirmed) return;

    try {
      await api.post(`/admin/sessions/revoke-others`, {}, { withCredentials: true });
      toast.success("All other sessions logged out");
      fetchSessions();
    } catch (err) {
      console.error("logoutOtherSessions", err);
      toast.error("Failed to logout other sessions");
    }
  };

  const handleDeleteSession = async (sessionId) => {
    const result = await Swal.fire({
      title: "Delete Session?",
      text: "This will permanently remove this session record.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete"
    });

    if (!result.isConfirmed) return;

    try {
      await api.delete(`/admin/sessions/${sessionId}`, { withCredentials: true });
      toast.success("Session deleted successfully");
      fetchSessions();
    } catch (err) {
      console.error("deleteSession", err);
      toast.error("Failed to delete session");
    }
  };

  const suspiciousSessions = 0; // Future: detect suspicious IPs/locations

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center lg:text-left">
        <h1 className="text-2xl font-bold text-gray-900">Login Sessions</h1>
        <p className="text-gray-600 mt-2">Manage your active sessions and security</p>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={Shield} color="blue" label="Total Sessions" value={sessions.length} />
        <StatCard icon={CheckCircle} color="green" label="Active" value={sessions.filter(s => s.isActive).length} />
        <StatCard icon={AlertTriangle} color="red" label="Suspicious" value={suspiciousSessions} />
      </div>

      {/* Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h3 className="text-lg font-medium text-gray-900">Session Management</h3>
          <button
            onClick={handleLogoutAllOther}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center"
          >
            <LogOut size={20} className="mr-2" />
            Logout All Other Sessions
          </button>
        </div>
      </div>

      {/* Sessions List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {sessions.map((session) => {
          const DeviceIcon = getDeviceIcon(session.device);
          return (
            <div key={session._id} className="p-6 border-b flex justify-between items-center hover:bg-gray-50 transition">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-gray-100">
                  <DeviceIcon className="h-6 w-6 text-gray-600" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-gray-900">
                    {session.device}
                    {session.isActive && <span className="ml-2 text-green-600 text-xs">Active</span>}
                  </h4>

                  {/* ✅ Admin Info */}
                  {session.adminId && (
                    <p className="text-sm text-gray-800">
                      👤 <strong>{session.adminId.username}</strong> — {session.adminId.email}
                    </p>
                  )}

                  <p className="text-sm text-gray-600">
                    <MapPin size={14} className="inline mr-1" />
                    {session.location || 'Unknown'}
                  </p>
                  <p className="text-sm text-gray-600">
                    <Clock size={14} className="inline mr-1" />
                    {formatLastActive(session.lastSeenAt)}
                  </p>
                  <p className="text-sm"><strong>IP:</strong> {session.ip || 'N/A'}</p>
                </div>
              </div>

              <div className="flex space-x-3">
                {session.isActive && (
                  <button
                    onClick={() => handleLogoutSession(session.sessionId)}
                    className="px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg flex items-center"
                  >
                    <LogOut size={16} className="mr-1" /> Logout
                  </button>
                )}
                <button
                  onClick={() => handleDeleteSession(session.sessionId)}
                  className="px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg flex items-center"
                >
                  <Trash2 size={16} className="mr-1" /> Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, color, label, value }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <div className="flex items-center">
      <div className={`bg-${color}-100 p-3 rounded-full`}>
        <Icon className={`h-6 w-6 text-${color}-600`} />
      </div>
      <div className="ml-4">
        <p className="text-sm text-gray-600">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  </div>
);

export default LoginSession;
