import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us! We'll get back to you soon.");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="w-full flex flex-col lg:flex-row items-center justify-center p-6 sm:p-8 bg-white min-h-screen "
    >
      {/* Left Side - Contact Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center relative px-4 sm:px-6 lg:px-12">
        {/* Custom Header Shape */}
        <div
          className="absolute top-0 z-10 w-full max-w-md flex flex-col items-center bg-gradient-to-r from-[#57007B] to-[#F76680] text-white rounded-t-lg pb-5 pt-12 border-b border-gray-200"
          style={{
            clipPath: "polygon(0% 0%, 100% 0%, 100% 85%, 50% 100%, 0% 85%)",
            borderRadius: "12px 12px 0 0",
          }}
        >
          <h3 className="text-lg sm:text-xl font-bold">Contact Us</h3>
        </div>

        {/* Contact Form */}
        <form
          className="bg-white p-6 sm:p-8 border border-gray-200 shadow-lg rounded-lg w-full max-w-md relative z-0 mt-16"
          onSubmit={handleSubmit}
        >
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md text-gray-700 text-sm focus:ring focus:ring-purple-200"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md text-gray-700 text-sm focus:ring focus:ring-purple-200"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md text-gray-700 text-sm focus:ring focus:ring-purple-200"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md text-gray-700 text-sm focus:ring focus:ring-purple-200"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#6675F7] to-[#57007B] text-white px-4 py-3 rounded-md shadow-md text-sm font-semibold hover:opacity-90 transition-all"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Right Side - Contact Info */}
      
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-12 mt-8 lg:mt-0">
  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent inline-block">
    <span className="text-gray-700">Get in To</span>uch with Us
  </h1>
  <p className="text-sm sm:text-base lg:text-lg text-gray-700 mt-3 max-w-md">
    We value your feedback and inquiries. Please fill out the form, and we'll respond to you as soon as possible.
  </p>
  <button
    onClick={() => window.open("https://wa.me/250794377409", "_blank")}
    className="mt-6 flex items-center gap-3 border border-green-500 text-green-500 bg-white px-5 py-3 rounded-md shadow-md text-sm font-semibold transition-all duration-300 hover:bg-green-500 hover:text-white group"
    style={{ borderRadius: "30px" }}
  >
    <div className="w-8 h-8 flex items-center justify-center overflow-hidden transition-all duration-300 relative">
      <img
        src="../assets/images/whatsapp.png"
        alt="Chat Icon"
        className="w-6 h-6 transition-all duration-300 group-hover:opacity-0"
      />
      <img
        src="../assets/images/white.png"
        alt="Chat Icon Hover"
        className="w-6 h-6 transition-all duration-300 absolute opacity-0 group-hover:opacity-100"
      />
    </div>
    <h1 className="font-bold text-sm">Chat with Us</h1>
  </button>

  {/* Contact Info */}
  import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

<div className="mt-4 flex flex-col items-start text-gray-700 text-sm space-y-2">
  <div className="flex items-center gap-2">
    <FaPhoneAlt className="w-5 h-5 text-[#57007B]" />
    <span> Call/WhatsApp: <a href="tel:+250XXXXXX" className="font-semibold">+250 XXXX XXXX</a></span>
  </div>

  <div className="flex items-center gap-2">
    <FaEnvelope className="w-5 h-5 text-[#57007B]" />
    <span>Email: <a href="mailto:info@bonetElite.com" className="font-semibold">info@bonetElite.com</a></span>
  </div>

  <div className="flex items-center gap-2">
    <FaMapMarkerAlt className="w-5 h-5 text-[#57007B]" />
    <span>Location: Kigali, Rwanda</span>
  </div>
</div>
</div>
    </motion.div>
  );
};

export default ContactUs;
