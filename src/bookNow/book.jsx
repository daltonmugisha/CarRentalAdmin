import React, { useState } from "react";
import { motion } from "framer-motion";

const FirstBook = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
  });
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 5000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="w-full flex flex-col lg:flex-row items-center justify-center p-6 sm:p-8 bg-white min-h-screen border-b border-gray-200 relative"
    >
      {/* Popup Notification */}
      {showPopup && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white px-6 py-3 rounded-lg shadow-lg z-50 text-sm sm:text-base">
          Booking Confirmed! Please check your email ({formData.email}) for further details.
        </div>
      )}

      {/* Left Side - Booking Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center relative px-4 sm:px-6 lg:px-12">
        <div
          className="absolute top-0 z-10 w-full max-w-md flex flex-col items-center bg-gradient-to-r from-[#57007B] to-[#F76680] text-white rounded-t-lg pb-5 pt-12 border-b border-gray-200"
          style={{
            clipPath: "polygon(0% 0%, 100% 0%, 100% 85%, 50% 100%, 0% 85%)",
            borderRadius: "12px 12px 0 0",
          }}
        >
          <h3 className="text-lg sm:text-xl font-bold">Book Now</h3>
        </div>

        {/* Booking Form */}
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
            <label className="block text-gray-700 text-sm font-medium">Service</label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-md text-gray-700 text-sm focus:ring focus:ring-purple-200"
              required
            >
              <option value="">Select a Service</option>
              <option value="AI-Powered Booking">AI-Powered Booking</option>
              <option value="AI-Powered Scheduling">AI-Powered Scheduling</option>
              <option value="Business Insights">Business Insights & Reporting</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#6675F7] to-[#57007B] text-white px-4 py-3 rounded-md shadow-md text-sm font-semibold hover:opacity-90 transition-all"
          >
            Confirm Booking
          </button>
        </form>
      </div>

      {/* Right Side - Booking Info */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-12 mt-8 lg:mt-0">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent inline-block">
          AI-Powered Booking System
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-gray-700 mt-3 max-w-md">
          Thank you for your interest! Once you complete your booking, we will reach out via email with further details regarding your reservation.
        </p>
      </div>
    </motion.div>
  );
};

export default FirstBook;