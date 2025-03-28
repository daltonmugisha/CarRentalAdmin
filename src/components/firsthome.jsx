import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; // Import navigate

const FirstHome = () => {
  const navigate = useNavigate(); // Initialize navigate function

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative w-full h-[80vh] bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/your-image.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center text-left px-4 sm:px-8 lg:px-12">
        {/* Title */}
        <h1 className="text-2xl sm:text-4xl font-bold max-w-lg bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
          Welcome To Bonet Elite Services
        </h1>
        {/* Subtitle */}
        <p className="text-lg italic text-gray-300 mt-4 max-w-xl">
        “Your Trusted Partner for Travel, Business & Investment in Rwanda”
        </p>
        <p className="text-gray-200 mt-2 max-w-2xl">
          We simplify your experience in Rwanda by offering tailored travel, business,
          and investment support. Whether you are a tourist, an entrepreneur, or a foreign 
          investor, we ensure a smooth and hassle-free journey from arrival to establishment.
        </p>

        {/* Button (Now inside the overlay) */}
        <motion.button 
          initial={{ opacity: 0, y: -50 }}
          animate={{
            opacity: 1,
            y: 0,
            boxShadow: [
              "0px 0px 0px rgba(87, 0, 123, 0.2)", 
              "0px 0px 10px rgba(87, 0, 123, 0.5)", 
              "0px 0px 0px rgba(87, 0, 123, 0.2)"
            ],
          }}
          whileHover={{ scale: 1.05 }}
          className="ml-4 sm:ml-8 lg:-ml-0 bg-gradient-to-r from-[#6675F7] to-[#57007B] text-white px-5 py-2 rounded-lg text-base font-medium transition-transform mt-6"
          onClick={() => navigate("/map")} style={{width:'200px'}}
        >
          Let's get started!
        </motion.button>
      </div>

      {/* Animated Circles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, y: 100, rotate: 0, opacity: 0 }}
            animate={{ scale: 1.3, y: -window.innerHeight, rotate: 360, opacity: 1 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear", delay: index * 0.3 }}
            className="absolute w-8 h-8 border-2 border-transparent rounded-full"
            style={{
              borderImage: "linear-gradient(to right, #57007B, #F76680) 1",
              top: "100%",
              left: `${(index % 10) * 10 + 5}%`,
              background: "transparent",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default FirstHome;
