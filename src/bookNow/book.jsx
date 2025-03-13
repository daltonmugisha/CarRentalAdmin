import React, { useState } from "react";

const BookNow = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    service: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Booking Confirmed! We will contact you soon.");
  };

  return (
    <div className="w-full flex flex-col items-center p-8 bg-white min-h-[500px]">
      <h2 className="text-black text-3xl font-bold text-center mb-6">
        Book <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Now</span>
      </h2>
      <form 
        className="bg-gray-100 p-6 rounded-lg shadow-lg w-full max-w-lg" 
        onSubmit={handleSubmit}
      >
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            className="w-full p-2 border rounded mt-1"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Email</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            className="w-full p-2 border rounded mt-1"
            required
          />
        </div>

        <div className="mb-4 grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700">Date</label>
            <input 
              type="date" 
              name="date" 
              value={formData.date} 
              onChange={handleChange} 
              className="w-full p-2 border rounded mt-1"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700">Time</label>
            <input 
              type="time" 
              name="time" 
              value={formData.time} 
              onChange={handleChange} 
              className="w-full p-2 border rounded mt-1"
              required
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-700">Service</label>
          <select 
            name="service" 
            value={formData.service} 
            onChange={handleChange} 
            className="w-full p-2 border rounded mt-1"
            required
          >
            <option value="">Select a Service</option>
            <option value="AI-Powered Booking">AI-Powered Booking</option>
            <option value="AI-Powered Scheduling">AI-Powered Scheduling</option>
            <option value="Business Insights">Business Insights & Reporting</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-gradient-to-r from-[#6675F7] to-[#57007B] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-90 transition-all">
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookNow;