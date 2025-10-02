import React, { useEffect, useState } from "react";
import { Plus, Trash2, Edit, Save } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";
import api from "../api";

const SECTIONS = [
  "Dashboard",
  "HomeVideo",
  "Gallery",
  "Events",
  "UserInformation",
  "Donations",
  "Admin",
  "Profile",
  "UpdatePassword",
  "LoginSessions",
  "Message",
  "All",
];

const Admin = () => {
  const [admins, setAdmins] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [newAdmin, setNewAdmin] = useState({
    username: "",
    email: "",
    password: "",
    role: "admin",
    sections: [],
  });

  // ✅ Fetch admins (filter out superadmins)
  const fetchAdmins = async () => {
    try {
      const res = await api.get("/admin");
      const onlyAdmins = (res.data.data || []).filter((a) => a.role === "admin");
      setAdmins(onlyAdmins);
    } catch (err) {
      console.error("Error fetching admins:", err);
      toast.error("Failed to fetch admins");
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleChange = (e) => {
    setNewAdmin({ ...newAdmin, [e.target.name]: e.target.value });
  };

  const toggleSection = (section) => {
    setNewAdmin((prev) => {
      const hasSection = prev.sections.includes(section);
      return {
        ...prev,
        sections: hasSection
          ? prev.sections.filter((s) => s !== section)
          : [...prev.sections, section],
      };
    });
  };

  const handleSubmit = async () => {
    try {
      if (editingAdmin) {
        await api.put(`/admin/${editingAdmin._id}`, newAdmin);
        toast.success("Admin updated successfully");
      } else {
        await api.post("/admin/addadmin", newAdmin);
        toast.success("Admin added successfully");
      }

      setNewAdmin({
        username: "",
        email: "",
        password: "",
        role: "admin",
        sections: [],
      });
      setEditingAdmin(null);
      setShowForm(false);
      fetchAdmins();
    } catch (err) {
      console.error("Error saving admin:", err);
      toast.error("Failed to save admin");
    }
  };

  const handleDelete = async (adminId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This admin will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/admin/${adminId}`);
        setAdmins(admins.filter((a) => a._id !== adminId));
        Swal.fire("Deleted!", "Admin has been deleted.", "success");
      } catch (err) {
        console.error("Error deleting admin:", err);
        Swal.fire("Error!", "Failed to delete admin.", "error");
      }
    }
  };

  const handleEdit = (admin) => {
    setEditingAdmin(admin);
    setNewAdmin({
      username: admin.username,
      email: admin.email,
      password: "",
      role: admin.role,
      sections: admin.sections,
    });
    setShowForm(true);
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col space-y-6 p-4 sm:p-6">
      <Toaster position="top-center" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900 text-center sm:text-left">
          Admin Management
        </h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingAdmin(null);
            setNewAdmin({
              username: "",
              email: "",
              password: "",
              role: "admin",
              sections: [],
            });
          }}
          className="bg-red-900 text-white px-4 py-2 rounded-lg hover:bg-red-800 flex items-center justify-center"
        >
          <Plus size={20} className="mr-2" />
          {showForm ? "Close Form" : "Add New Admin"}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow border max-w-xl w-full mx-auto">
          <h2 className="text-lg font-semibold mb-4 text-center">
            {editingAdmin ? "Edit Admin" : "Add New Admin"}
          </h2>

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={newAdmin.username}
            onChange={handleChange}
            className="border p-2 w-full mb-3 rounded"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={newAdmin.email}
            onChange={handleChange}
            className="border p-2 w-full mb-3 rounded"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={newAdmin.password}
            onChange={handleChange}
            className="border p-2 w-full mb-3 rounded"
          />

          {/* Role Dropdown */}
          <div className="mb-4">
            <label className="block font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              name="role"
              value={newAdmin.role}
              onChange={handleChange}
              className="border p-2 w-full rounded"
            >
              <option value="admin">Admin</option>
              <option value="superadmin">Super Admin</option>
            </select>
          </div>

          {/* Section Assignment */}
          {newAdmin.role === "admin" && (
            <div className="mb-4">
              <p className="font-medium text-gray-700 mb-2">
                Assign Sections
              </p>
              <div className="flex flex-wrap gap-2">
                {SECTIONS.map((section) => (
                  <label
                    key={section}
                    className={`px-3 py-1 rounded-lg cursor-pointer text-sm ${
                      newAdmin.sections.includes(section)
                        ? "bg-red-900 text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                    onClick={() => toggleSection(section)}
                  >
                    {section}
                  </label>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-500 flex items-center justify-center"
          >
            <Save size={16} className="mr-2" />
            {editingAdmin ? "Update Admin" : "Save Admin"}
          </button>
        </div>
      )}

      {/* Admin Table (Responsive + Scrollable) */}
      <div className="bg-white rounded-lg shadow border w-full">
        <div className="overflow-x-auto relative">
          {/* Scroll hint gradient */}
          <div className="absolute top-0 right-0 h-full w-6 bg-gradient-to-l from-white pointer-events-none hidden sm:block"></div>

          <table className="min-w-[700px] w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-700 sticky top-0 text-xs sm:text-sm">
              <tr>
                <th className="px-3 sm:px-4 py-3 whitespace-nowrap">Username</th>
                <th className="px-3 sm:px-4 py-3 whitespace-nowrap">Email</th>
                <th className="px-3 sm:px-4 py-3 whitespace-nowrap">Role</th>
                <th className="px-3 sm:px-4 py-3 whitespace-nowrap">Sections</th>
                <th className="px-3 sm:px-4 py-3 text-right whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin) => (
                <tr
                  key={admin._id}
                  className="border-t hover:bg-gray-50 text-xs sm:text-sm"
                >
                  <td className="px-3 sm:px-4 py-2">{admin.username}</td>
                  <td className="px-3 sm:px-4 py-2 break-words">{admin.email}</td>
                  <td className="px-3 sm:px-4 py-2 capitalize">{admin.role}</td>
                  <td className="px-3 sm:px-4 py-2 break-words">
                    {admin.sections.join(", ")}
                  </td>
                  <td className="px-3 sm:px-4 py-2 flex space-x-2 justify-end">
                    <button
                      onClick={() => handleEdit(admin)}
                      className="p-1 sm:p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg"
                    >
                      <Edit size={14} className="sm:size-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(admin._id)}
                      className="p-1 sm:p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={14} className="sm:size-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {admins.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-gray-500 py-4">
                    No admins found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;
