import React, { useState, useEffect } from "react";
import { Video, Plus, Edit, Trash2, Eye, Filter, Save } from "lucide-react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2"; // ✅ SweetAlert2
import api from "../api";

// const API_BASE = "http://localhost:8000/api/homevideo";

const HomeVideo = () => {
  const [videos, setVideos] = useState([]);
  const [filter, setFilter] = useState("Latest");
  const [showForm, setShowForm] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);

  const [newVideo, setNewVideo] = useState({
    title: "",
    description: "",
    videoFile: null,
  });

  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // Fetch videos
  const fetchVideos = async () => {
    try {
      const res = await api.get("/homevideo/getvideo");
      let data = res.data.data || [];

      if (filter === "Latest") {
        data = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else if (filter === "Oldest") {
        data = data.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      }

      setVideos(data);
    } catch (err) {
      console.error("Error fetching videos:", err);
      toast.error("Failed to fetch videos");
    }
  };

  useEffect(() => {
    fetchVideos();
  }, [filter]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setNewVideo({ ...newVideo, videoFile: files[0] });
    } else {
      setNewVideo({ ...newVideo, [name]: value });
    }
  };

  // Add or Update video
  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append("title", newVideo.title);
      formData.append("description", newVideo.description);
      if (newVideo.videoFile) {
        formData.append("video", newVideo.videoFile);
      }

      if (editingVideo) {
        formData.append("_id", editingVideo._id);
        await api.put("/homevideo/updatevideo", formData, {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        });
        toast.success("Video updated successfully");
      } else {
        await api.post("/homevideo/addvideo", formData, {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        });
        toast.success("Video added successfully");
      }

      setNewVideo({ title: "", description: "", videoFile: null });
      setEditingVideo(null);
      setShowForm(false);
      fetchVideos();
    } catch (err) {
      console.error("Error saving video:", err);
      toast.error("Failed to save video");
    }
  };

  // Delete video with SweetAlert2
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This video will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/homevideo/deletevideo/${id}`, { withCredentials: true });
        setVideos(videos.filter((v) => v._id !== id));
        Swal.fire("Deleted!", "Your video has been deleted.", "success");
      } catch (err) {
        console.error("Error deleting video:", err);
        Swal.fire("Error!", "Failed to delete video.", "error");
      }
    }
  };

  // Start editing
  const handleEdit = (video) => {
    setEditingVideo(video);
    setNewVideo({
      title: video.title,
      description: video.description,
      videoFile: null,
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      <Toaster
                position="top-center"
                reverseOrder={false}
                toastOptions={{
                  // Default styles
                  style: {
                    background: "#fff8f2", 
                    color: "#8D2032",     // deep maroon text
                    fontSize: "15px",
                    fontWeight: "500",
                    border: "1px solid #f97316", // orange border
                    padding: "12px 16px",
                    borderRadius: "12px",
                    boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                  },
                  // Success style
                  success: {
                    style: {
                      background: "#f0fdf4", // light green
                      color: "#166534",      // dark green text
                      border: "1px solid #22c55e",
                    },
                    iconTheme: {
                      primary: "#22c55e",
                      secondary: "#f0fdf4",
                    },
                  },
                  // Error style
                  error: {
                    style: {
                      background: "#fef2f2", // light red background
                      color: "#991b1b",      // dark red
                      border: "1px solid #ef4444",
                    },
                    iconTheme: {
                      primary: "#ef4444",
                      secondary: "#fef2f2",
                    },
                  },
                }}
              />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Home Video Management
          </h1>
          <p className="text-gray-600">Upload, edit, and manage homepage videos</p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingVideo(null);
            setNewVideo({ title: "", description: "", videoFile: null });
          }}
          className="bg-red-900 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors flex items-center"
        >
          <Plus size={20} className="mr-2" />
          {showForm ? "Close Form" : "Add New Video"}
        </button>
      </div>

      {/* Filter */}
      <div className="flex items-center space-x-4">
        <Filter size={18} className="text-gray-500" />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-lg p-2 text-sm"
        >
          <option value="Latest">Latest</option>
          <option value="Oldest">Oldest</option>
        </select>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
          <h2 className="text-lg font-semibold mb-4">
            {editingVideo ? "Edit Video" : "Add New Video"}
          </h2>
          <input
            type="text"
            name="title"
            placeholder="Video Title"
            value={newVideo.title}
            onChange={handleChange}
            className="border p-2 w-full mb-2 rounded"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={newVideo.description}
            onChange={handleChange}
            className="border p-2 w-full mb-2 rounded"
          />
          <input
            type="file"
            name="videoFile"
            accept="video/*"
            onChange={handleChange}
            className="border p-2 w-full mb-2 rounded"
          />
          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 flex items-center"
          >
            <Save size={16} className="mr-2" />
            {editingVideo ? "Update Video" : "Save Video"}
          </button>
        </div>
      )}

      {/* Video List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div
            key={video._id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-48 bg-black flex items-center justify-center">
              <video
                src={`${BASE_URL}${video.videoUrl}`}
                controls
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">{video.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{video.description}</p>
              <p className="text-xs text-gray-500">
                Created: {new Date(video.createdAt).toLocaleDateString()}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(video)}
                    className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(video._id)}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <button
                  className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  onClick={() =>
                    window.open(`http://localhost:8000${video.videoUrl}`, "_blank")
                  }
                >
                  <Eye size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {videos.length === 0 && (
          <p className="text-gray-500 text-sm col-span-full text-center">
            No videos found.
          </p>
        )}
      </div>
    </div>
  );
};

export default HomeVideo;
