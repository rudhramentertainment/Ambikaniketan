import React, { useEffect, useState } from "react";
import { Plus, Trash2, Eye, Filter, Save, Edit } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";
import api from "../api"; // Axios instance (baseURL: http://localhost:8000/api/event)

const Events = () => {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("Latest");
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [newEvent, setNewEvent] = useState({
    title: "",
    description: "",
    image: null,
  });
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // Fetch all events
  const fetchEvents = async () => {
    try {
      const res = await api.get("/event");
      let data = res.data.data || [];

      if (filter === "Latest") {
        data = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else if (filter === "Oldest") {
        data = data.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      }

      setEvents(data);
    } catch (err) {
      console.error("Error fetching events:", err);
      toast.error("Failed to fetch events");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [filter]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setNewEvent({ ...newEvent, image: files[0] });
    } else {
      setNewEvent({ ...newEvent, [name]: value });
    }
  };

  // Add or Update Event
  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append("title", newEvent.title);
      formData.append("description", newEvent.description);

      if (newEvent.image) {
        formData.append("image", newEvent.image);
      }

      if (editingEvent) {
        // ✅ Update existing event
        await api.put(`/event/${editingEvent._id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Event updated successfully");
      } else {
        // ✅ Add new event
        await api.post("/event/addevent", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Event added successfully");
      }

      setNewEvent({ title: "", description: "", image: null });
      setEditingEvent(null);
      setShowForm(false);
      fetchEvents();
    } catch (err) {
      console.error("Error saving event:", err);
      toast.error("Failed to save event");
    }
  };

  // Delete Event
  const handleDelete = async (eventId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This event will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/event/${eventId}`);
        setEvents(events.filter((e) => e._id !== eventId));
        Swal.fire("Deleted!", "Event has been deleted.", "success");
      } catch (err) {
        console.error("Error deleting event:", err);
        Swal.fire("Error!", "Failed to delete event.", "error");
      }
    }
  };

  // Start editing event
  const handleEdit = (event) => {
    setEditingEvent(event);
    setNewEvent({
      title: event.title,
      description: event.description,
      image: null,
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      <Toaster position="top-center" reverseOrder={false} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Events Management</h1>
          <p className="text-gray-600">Create, edit and manage events</p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingEvent(null);
            setNewEvent({ title: "", description: "", image: null });
          }}
          className="bg-red-900 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors flex items-center"
        >
          <Plus size={20} className="mr-2" />
          {showForm ? "Close Form" : "Add New Event"}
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
            {editingEvent ? "Edit Event" : "Add New Event"}
          </h2>
          <input
            type="text"
            name="title"
            placeholder="Event Title"
            value={newEvent.title}
            onChange={handleChange}
            className="border p-2 w-full mb-2 rounded"
          />
          <textarea
            name="description"
            placeholder="Event Description"
            value={newEvent.description}
            onChange={handleChange}
            className="border p-2 w-full mb-2 rounded"
          />
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="border p-2 w-full mb-2 rounded"
          />
          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 flex items-center"
          >
            <Save size={16} className="mr-2" />
            {editingEvent ? "Update Event" : "Save Event"}
          </button>
        </div>
      )}

      {/* Events List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event._id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-48 bg-gray-100 flex items-center justify-center">
               <img
                src={`${BASE_URL}${event.imageUrl}`}
                alt={event.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">{event.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{event.description}</p>
              <p className="text-xs text-gray-500">
                Added: {new Date(event.createdAt).toLocaleDateString()}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex space-x-2">
                  <button
                    onClick={() =>
                      window.open(`http://localhost:8000${event.imageUrl}`, "_blank")
                    }
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    onClick={() => handleEdit(event)}
                    className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(event._id)}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {events.length === 0 && (
          <p className="text-gray-500 text-sm col-span-full text-center">
            No events found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Events;
