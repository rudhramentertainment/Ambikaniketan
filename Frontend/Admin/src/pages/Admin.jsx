import React, { useEffect, useState } from "react";
import { Plus, Trash2, Edit, Save } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";
import api from "../api";

const SECTIONS = ["Vriddhashram", "Gaushala", "EyeHospital", "School", "Events"];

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

  // Fetch admins
  const fetchAdmins = async () => {
    try {
      const res = await api.get("/admin");
      setAdmins(res.data.data || []);
    } catch (err) {
      console.error("Error fetching admins:", err);
      toast.error("Failed to fetch admins");
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setNewAdmin({ ...newAdmin, [e.target.name]: e.target.value });
  };

  // Toggle section assignment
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

  // Add/Update Admin
  const handleSubmit = async () => {
    try {
      if (editingAdmin) {
        await api.put(`/admin/${editingAdmin._id}`, newAdmin);
        toast.success("Admin updated successfully");
      } else {
        await api.post("/admin/addadmin", newAdmin);
        toast.success("Admin added successfully");
      }

      setNewAdmin({ username: "", email: "", password: "", role: "admin", sections: [] });
      setEditingAdmin(null);
      setShowForm(false);
      fetchAdmins();
    } catch (err) {
      console.error("Error saving admin:", err);
      toast.error("Failed to save admin");
    }
  };

  // Delete Admin
  const handleDelete = async (adminId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This admin will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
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

  // Edit Admin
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
    <div className="space-y-6">
      <Toaster position="top-center" />

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Admin Management</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingAdmin(null);
            setNewAdmin({ username: "", email: "", password: "", role: "admin", sections: [] });
          }}
          className="bg-red-900 text-white px-4 py-2 rounded-lg hover:bg-red-800 flex items-center"
        >
          <Plus size={20} className="mr-2" />
          {showForm ? "Close Form" : "Add New Admin"}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow border">
          <h2 className="text-lg font-semibold mb-4">
            {editingAdmin ? "Edit Admin" : "Add New Admin"}
          </h2>

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={newAdmin.username}
            onChange={handleChange}
            className="border p-2 w-full mb-2 rounded"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={newAdmin.email}
            onChange={handleChange}
            className="border p-2 w-full mb-2 rounded"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={newAdmin.password}
            onChange={handleChange}
            className="border p-2 w-full mb-2 rounded"
          />

          {/* Role Dropdown */}
          <div className="mb-4">
            <label className="block font-medium text-gray-700 mb-1">Role</label>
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

          {/* Sections (only for admin) */}
          {newAdmin.role === "admin" && (
            <div className="mb-4">
              <p className="font-medium text-gray-700 mb-2">Assign Sections</p>
              <div className="flex flex-wrap gap-2">
                {SECTIONS.map((section) => (
                  <label
                    key={section}
                    className={`px-3 py-1 rounded-lg cursor-pointer ${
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
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 flex items-center"
          >
            <Save size={16} className="mr-2" />
            {editingAdmin ? "Update Admin" : "Save Admin"}
          </button>
        </div>
      )}

      {/* Admins List */}
      <div className="bg-white rounded-lg shadow border overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-2">Username</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Sections</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin) => (
              <tr key={admin._id} className="border-t">
                <td className="px-4 py-2">{admin.username}</td>
                <td className="px-4 py-2">{admin.email}</td>
                <td className="px-4 py-2 capitalize">{admin.role}</td>
                <td className="px-4 py-2">
                  {admin.role === "superadmin" ? "All" : admin.sections.join(", ")}
                </td>
                <td className="px-4 py-2 flex space-x-2">
                  <button
                    onClick={() => handleEdit(admin)}
                    className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(admin._id)}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={16} />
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
  );
};

export default Admin;
