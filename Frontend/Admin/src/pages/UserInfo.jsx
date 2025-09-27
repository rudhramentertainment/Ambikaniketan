import React, { useEffect, useState } from "react";
import { Edit, Trash2, Search } from "lucide-react";
import api from "../api";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";

const UserInfo = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("Latest");
  const [loading, setLoading] = useState(false);

  // ✅ Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  // ✅ Fetch donations (user info)
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/donate");
      let data = res.data.data || [];

      // Apply sorting
      if (filter === "Latest") {
        data = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else {
        data = data.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      }

      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [filter]);

  // ✅ Handle delete
  const handleDelete = async (userId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This record will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/donate/${userId}`);
        setUsers(users.filter((u) => u._id !== userId));
        Swal.fire("Deleted!", "User info has been deleted.", "success");
      } catch (err) {
        console.error("Error deleting user:", err);
        Swal.fire("Error!", "Failed to delete user.", "error");
      }
    }
  };

  // ✅ Status color mapping
  const getStatusColor = (status) => {
    switch (status) {
      case "authorized":
        return "bg-green-100 text-green-800";
      case "created":
        return "bg-blue-100 text-blue-800";
      case "failed":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "refunded":
        return "bg-purple-100 text-purple-800";
      case "captured":
        return "bg-indigo-100 text-indigo-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // ✅ Search filter
  const filteredUsers = users.filter((user) => {
    const search = searchTerm.toLowerCase();
    return (
      user.donorName.toLowerCase().includes(search) ||
      user.donorEmail.toLowerCase().includes(search) ||
      user.donorPhone.includes(search)
    );
  });

  // ✅ Pagination logic
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredUsers.slice(indexOfFirstRecord, indexOfLastRecord);
  const totalPages = Math.ceil(filteredUsers.length / recordsPerPage);

  return (
    <div className="space-y-6">
      <Toaster position="top-center" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Information</h1>
          <p className="text-gray-600">Manage user donation records</p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search
            size={20}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>

        {/* Filter */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("Latest")}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === "Latest"
                ? "bg-red-900 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Latest
          </button>
          <button
            onClick={() => setFilter("Oldest")}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === "Oldest"
                ? "bg-red-900 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Oldest
          </button>
        </div>
      </div>

      {/* User Info Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-x-auto">
        {loading ? (
          <div className="p-6 text-center text-gray-500">Loading...</div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Phone</th>
                <th className="px-4 py-2">Created</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentRecords.map((user) => (
                <tr key={user._id} className="border-t">
                  <td className="px-4 py-2 font-medium">{user.donorName}</td>
                  <td className="px-4 py-2">{user.donorEmail}</td>
                  <td className="px-4 py-2">{user.donorPhone}</td>
                  <td className="px-4 py-2">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 text-xs rounded-full font-medium ${getStatusColor(
                        user.localStatus
                      )}`}
                    >
                      {user.localStatus}
                    </span>
                  </td>
                  <td className="px-4 py-2 flex space-x-2">
                    <button
                      onClick={() =>
                        toast("Edit feature not implemented yet", {
                          icon: "✏️",
                        })
                      }
                      className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {currentRecords.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center text-gray-500 py-4">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded-lg border disabled:opacity-50"
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded-lg border ${
                currentPage === i + 1
                  ? "bg-red-900 text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded-lg border disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default UserInfo;
