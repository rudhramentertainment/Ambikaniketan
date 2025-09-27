import React, { useEffect, useState } from "react";
import { User, Mail, Edit, Save, X, Shield } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import api from "../api"; // axios instance with baseURL + withCredentials

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "",
    sections: [],
    createdAt: "",
  });
  const [loading, setLoading] = useState(true);

  // ✅ Fetch admin details
  const fetchAdmin = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/me", { withCredentials: true });
      const data = res.data.admin;

      setAdmin(data);
      setFormData({
        username: data.username || "",
        email: data.email || "",
        role: data.role || "",
        sections: data.sections || [],
        createdAt: data.createdAt || "",
      });
    } catch (err) {
      console.error("Error fetching admin:", err);
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmin();
  }, []);

  // ✅ Handle input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Save changes
  const handleSave = async () => {
    try {
      const res = await api.put(`/admin/${admin._id}`, formData, {
        withCredentials: true,
      });
      toast.success("Profile updated successfully");
      setIsEditing(false);
      fetchAdmin();
    } catch (err) {
      console.error("Error updating profile:", err);
      toast.error("Failed to update profile");
    }
  };

  // ✅ Cancel edit
  const handleCancel = () => {
    setIsEditing(false);
    if (admin) {
      setFormData({
        username: admin.username,
        email: admin.email,
        role: admin.role,
        sections: admin.sections,
        createdAt: admin.createdAt,
      });
    }
  };

  if (loading) {
    return <div className="p-6 text-center text-gray-500">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <Toaster position="top-center" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>
          <p className="text-gray-600">Manage your personal information</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-red-900 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors flex items-center"
          >
            <Edit size={20} className="mr-2" />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors flex items-center"
            >
              <X size={20} className="mr-2" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
            >
              <Save size={20} className="mr-2" />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Profile Information */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Personal Information
        </h3>

        <div className="space-y-6">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            {isEditing ? (
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            ) : (
              <div className="flex items-center">
                <User className="h-5 w-5 text-gray-400 mr-3" />
                <span className="text-gray-900">{formData.username}</span>
              </div>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            {isEditing ? (
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            ) : (
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-gray-400 mr-3" />
                <span className="text-gray-900">{formData.email}</span>
              </div>
            )}
          </div>

          {/* Role */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Role
            </label>
            <div className="flex items-center">
              <Shield className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-gray-900">{formData.role}</span>
            </div>
          </div>

          {/* Sections */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sections
            </label>
            <div className="text-gray-900">
              {formData.sections && formData.sections.join(", ")}
            </div>
          </div>

          {/* Join Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Joined On
            </label>
            <div className="text-gray-900">
              {new Date(formData.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
