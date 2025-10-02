import React, { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

const Message = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all messages
  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await api.get("/message/getMessage");
      if (res.data.success) {
        setMessages(res.data.data);
      } else {
        toast.error(res.data.message || "Failed to load messages.");
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
      toast.error("Server error while fetching messages.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete message
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete Message?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await api.delete(`/message/deleteMessage/${id}`);
      if (res.data.success) {
        // ✅ Show a nice success popup
        await Swal.fire({
          title: "Deleted!",
          text: "The message has been deleted successfully.",
          icon: "success",
          confirmButtonColor: "#8D2032",
        });

        setMessages(messages.filter((msg) => msg._id !== id));
      } else {
        toast.error(res.data.message || "Failed to delete message.");
      }
    } catch (error) {
      console.error("Error deleting message:", error);
      toast.error("Server error while deleting message.");
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold text-[#8D2032] mb-6">User Messages</h2>

      {loading ? (
        <p className="text-gray-600">Loading messages...</p>
      ) : messages.length === 0 ? (
        <p className="text-gray-600 text-center">No messages found.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow border border-gray-200">
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead className="bg-[#8D2032] text-white">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {messages.map((msg) => (
                <tr key={msg._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{msg.name}</td>
                  <td className="px-4 py-3">{msg.email}</td>
                  <td className="px-4 py-3">{msg.subject}</td>
                  <td className="px-4 py-3 max-w-xs break-words">
                    {msg.message}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => handleDelete(msg._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default Message;
