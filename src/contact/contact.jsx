import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Swal from "sweetalert2";
import axios from "axios";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_number: "",
    whatsapp_number: "",
    inquiry_type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8080/bonetProject/backend/public/comments",
        formData
      );

     

      if (response.status === 200 || response.status === 201) {
        Swal.fire({
          icon: "success",
          title: "Message Sent!",
          text: "Thank you for contacting us. We'll get back to you soon.",
          timer: 2500,
          showConfirmButton: false,
        });

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone_number: "",
          whatsapp_number: "",
          inquiry_type: "",
          message: "",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops!",
          text: "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      console.error("Error submitting comment:", error);
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: "There was an error sending your message. Try again later.",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="w-full flex flex-col lg:flex-row items-center justify-center p-6 sm:p-8 bg-white min-h-screen "
    >
      <div className="w-full lg:w-1/2 flex flex-col items-center relative px-4 sm:px-6 lg:px-12">
        <form
          className="bg-white p-6 sm:p-8 border border-gray-200 shadow-lg rounded-lg w-full max-w-4xl relative z-0"
          onSubmit={handleSubmit}
        >
          <h3 className="text-lg sm:text-xl mb-10 font-bold text-gray-700">
            Contact Us
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full name"
              style={{ fontSize: "15px" }}
              className="border-b border-gray-500 focus:outline-none focus:border-gray-200 py-2 w-full placeholder:text-gray-400 text-gray-700"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              style={{ fontSize: "15px" }}
              className="border-b border-gray-500 focus:outline-none focus:border-gray-200 py-2 w-full placeholder:text-gray-400 text-gray-700"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <input
              type="tel"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              placeholder="Phone number"
              style={{ fontSize: "15px" }}
              className="border-b border-gray-500 focus:outline-none focus:border-gray-200 py-2 w-full placeholder:text-gray-400 text-gray-700"
              required
            />

            <input
              type="tel"
              name="whatsapp_number"
              value={formData.whatsapp_number}
              onChange={handleChange}
              placeholder="WhatsApp number"
              style={{ fontSize: "15px" }}
              className="border-b border-gray-500 focus:outline-none focus:border-gray-200 py-2 w-full placeholder:text-gray-400 text-gray-700"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 mb-1">Inquiry Type</label>
            <select
              name="inquiry_type"
              value={formData.inquiry_type}
              onChange={handleChange}
              className="border-b border-gray-500 focus:outline-none focus:border-gray-200 py-2 w-full placeholder:text-gray-400 text-gray-600"
              style={{ fontSize: "15px" }}
              required
            >
              <option value="" disabled>
                Select inquiry type
              </option>
              <option value="hotel">Hotel</option>
              <option value="department">Department</option>
              <option value="transport">Transport</option>
              <option value="businessSetup">Business Setup</option>
            </select>
          </div>

          <div className="mb-4">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message"
              style={{ fontSize: "15px" }}
              className="border-b border-gray-500 focus:outline-none focus:border-gray-200 py-2 w-full placeholder:text-gray-400 text-gray-700"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-[#188bff] text-white px-4 py-3 rounded-md shadow-md text-sm font-semibold hover:opacity-90 transition-all"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Contact Info Section */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-12 mt-8 lg:mt-0">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-[#188bff] bg-clip-text text-transparent inline-block">
          <span className="text-gray-700">Get in To</span>uch with Us
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-gray-700 mt-3 max-w-md">
          We value your feedback and inquiries. Please fill out the form, and
          we'll respond to you as soon as possible.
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

        <div className="mt-4 flex flex-col items-start text-gray-700 text-sm space-y-2">
          <div className="flex items-center gap-2">
            <FaPhoneAlt className="w-5 h-5 text-[#80cefd]" />
            <span>
              Call/WhatsApp:{" "}
              <a href="tel:+250XXXXXX" className="font-semibold">
                +250 XXXX XXXX
              </a>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <FaEnvelope className="w-5 h-5 text-[#80cefd]" />
            <span>
              Email:{" "}
              <a
                href="mailto:info@bonetElite.com"
                className="font-semibold"
              >
                info@bonetElite.com
              </a>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="w-5 h-5 text-[#80cefd]" />
            <span>Location: Kigali, Rwanda</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactUs;
