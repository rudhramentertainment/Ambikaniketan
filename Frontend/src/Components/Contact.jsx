import React from "react";
import { useState } from "react";
import api from "../api";
import toast from "react-hot-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.placeholder.toLowerCase()]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/message/addMessage", formData);
      if (res.data.success) {
        toast.success(res.data.message || "Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" }); 
      } else {
        toast.error(res.data.message || "Failed to send message");
      }
    } catch (error) {
      console.error("Error:", error);
      if (error.response && error.response.data) {
        const { message, errors } = error.response.data;
        if (errors && errors.length > 0) {
          toast.error(errors[0]);
        } else if (message) {
          toast.error(message);
        } else {
          toast.error("Server error. Try again later.");
        }
      } else {
        toast.error("Server error. Try again later.");
      }
    }
  };

  return (
    <section
      className="relative py-12"
      style={{
        backgroundColor: "#fdf3e3", 
        backgroundImage: `url('/pattern.png')`, // background decoration image
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right center",
        backgroundSize: "contain",
      }}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-center text-[#8D2032] mb-10">
          Get In Touch
        </h2>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#fdf3e3] p-6 rounded-md border border-[#8D2032] shadow-sm space-y-4"
          >
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border border-[#8D2032] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#8D2032]"
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full border border-[#8D2032] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#8D2032]"
            />
            <input
              type="text"
              placeholder="Subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full border border-[#8D2032] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#8D2032]"
            />
            <textarea
              placeholder="Message"
              rows="4"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full border border-[#8D2032] p-2 rounded focus:outline-none focus:ring-2 focus:ring-[#8D2032]"
            ></textarea>
            <button
              type="submit"
              className="bg-[#8D2032] text-white px-6 py-2 rounded hover:bg-[#a12c42] transition"
            >
              Submit
            </button>

            {/* Status message */}
            {status && (
              <p className="text-sm mt-2 text-center text-gray-700">{status}</p>
            )}
          </form>

          {/* Right Map */}
          <div className="w-full h-[350px] rounded-md overflow-hidden shadow-md border border-[#8D2032]">
            <iframe
              title="Ambika Niketan Temple"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.487518763924!2d72.80897231476394!3d21.160173985926834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f9fc02e5e5f%3A0x6f8a4a1d5e69d3dd!2sAmbika%20Niketan%20Temple!5e0!3m2!1sen!2sin!4v1634053632000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
