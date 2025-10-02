import React, { useEffect, useState } from "react";
import { Plus, Trash2, Eye, Filter, Save, Edit } from "lucide-react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2"; // ✅ new
import api from "../api";


const Gaushala = () => {
    const [photos, setPhotos] = useState([]);
    const [filter, setFilter] = useState("Latest");
    const [showForm, setShowForm] = useState(false);
    const [editingPhoto, setEditingPhoto] = useState(null);
    const [newPhoto, setNewPhoto] = useState({
        title: "",
        description: "",
        images: null,
    });

    const BASE_URL = import.meta.env.VITE_API_BASE_URL;
    // Fetch photos
    const fetchPhotos = async () => {
        try {
            const res = await api.get("/galleryphoto/Gaushala");
            let data = res.data.data || [];

            if (filter === "Latest") {
                data = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            } else if (filter === "Oldest") {
                data = data.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
            }

            setPhotos(data);
        } catch (err) {
            console.error("Error fetching photos:", err);
            toast.error("Failed to fetch photos");
        }
    };

    useEffect(() => {
        fetchPhotos();
    }, [filter]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setNewPhoto({ ...newPhoto, images: files });
        } else {
            setNewPhoto({ ...newPhoto, [name]: value });
        }
    };

    // Add or Update photo
   const handleSubmit = async () => {
  try {
    const formData = new FormData();
    formData.append("title", newPhoto.title);
    formData.append("description", newPhoto.description);

    if (editingPhoto) {
      // ✅ Update case
      if (newPhoto.images) {
        formData.append("image", newPhoto.images[0]);
      }
      await api.put(`/galleryphoto/Gaushala/${editingPhoto._id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Photo updated successfully");
    } else {
      // ✅ Add case
      formData.append("sectionName", "Gaushala");
      if (newPhoto.images) {
        for (let i = 0; i < newPhoto.images.length; i++) {
          formData.append("images", newPhoto.images[i]);
        }
      }
      await api.post("/galleryphoto/addPhoto", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Photo(s) added successfully");
    }

    setNewPhoto({ title: "", description: "", images: null });
    setEditingPhoto(null);
    setShowForm(false);
    fetchPhotos();
  } catch (err) {
    console.error("Error saving photo:", err);
    toast.error("Failed to save photo");
  }
};


    // Delete photo with SweetAlert2
    const handleDelete = async (photoId) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This photo will be permanently deleted.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "Cancel",
        });

        if (result.isConfirmed) {
            try {
                await api.delete(`/galleryphoto/Gaushala/${photoId}`);
                setPhotos(photos.filter((p) => p._id !== photoId));
                Swal.fire("Deleted!", "Your photo has been deleted.", "success");
            } catch (err) {
                console.error("Error deleting photo:", err);
                Swal.fire("Error!", "Failed to delete photo.", "error");
            }
        }
    };

    // Start editing
    const handleEdit = (photo) => {
        setEditingPhoto(photo);
        setNewPhoto({
            title: photo.title,
            description: photo.description,
            images: null,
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
                    <h1 className="text-2xl font-bold text-gray-900">Gaushala Photo Gallery</h1>
                    <p className="text-gray-600">Upload, edit, and manage Gaushala section photos</p>
                </div>
                <button
                    onClick={() => {
                        setShowForm(!showForm);
                        setEditingPhoto(null);
                        setNewPhoto({ title: "", description: "", images: null });
                    }}
                    className="bg-red-900 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors flex items-center"
                >
                    <Plus size={20} className="mr-2" />
                    {showForm ? "Close Form" : "Add New Photo"}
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
                        {editingPhoto ? "Edit Photo" : "Add New Photo"}
                    </h2>
                    <input
                        type="text"
                        name="title"
                        placeholder="Photo Title"
                        value={newPhoto.title}
                        onChange={handleChange}
                        className="border p-2 w-full mb-2 rounded"
                    />
                    <textarea
                        name="description"
                        placeholder="Description"
                        value={newPhoto.description}
                        onChange={handleChange}
                        className="border p-2 w-full mb-2 rounded"
                    />
                    <input
                        type="file"
                        name="images"
                        accept="image/*"
                        multiple={!editingPhoto}
                        onChange={handleChange}
                        className="border p-2 w-full mb-2 rounded"
                    />
                    <button
                        onClick={handleSubmit}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 flex items-center"
                    >
                        <Save size={16} className="mr-2" />
                        {editingPhoto ? "Update Photo" : "Save Photo(s)"}
                    </button>
                </div>
            )}

            {/* Photo List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {photos.map((photo) => (
                    <div
                        key={photo._id}
                        className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                    >
                        <div className="h-48 bg-gray-100 flex items-center justify-center">
                            <img
                              src={`${BASE_URL}${photo.imageUrl}`}
                                alt={photo.title}
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-gray-900 mb-2">{photo.title}</h3>
                            <p className="text-sm text-gray-600 mb-2">{photo.description}</p>
                            <p className="text-xs text-gray-500">
                                Added: {new Date(photo.createdAt).toLocaleDateString()}
                            </p>
                            <div className="mt-3 flex items-center justify-between">
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => window.open(`http://localhost:8000${photo.imageUrl}`, "_blank")}
                                        className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    >
                                        <Eye size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleEdit(photo)}
                                        className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                    >
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(photo._id)}
                                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {photos.length === 0 && (
                    <p className="text-gray-500 text-sm col-span-full text-center">
                        No photos found.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Gaushala;
