import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaChartLine, FaLightbulb } from "react-icons/fa";

const AIEnhancedBusinessComponent = () => {
  return (
    <div>

    <div className="text-3xl font-bold text-gray-700">
        <h1>Our <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Mission</span></h1>
      </div>
    <div className="bg-white py-16 flex justify-center px-4">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center md:items-stretch gap-6">
        
        {/* AI-Powered Automation */}
        <motion.div 
          className="bg-gray-100 p-8 flex flex-col items-center justify-center w-full md:w-1/3 rounded-lg shadow-md"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <FaRobot className="w-12 h-12 mb-4" style={{ fill: "url(#gradient)" }} />
          <h2 className="text-gray-900 text-2xl font-semibold mb-4 text-center">AI-Powered Automation</h2>
          <p className="text-gray-600 text-center">
            Streamline customer support, bookings, and business processes with smart AI solutions designed to enhance operational efficiency.
          </p>
        </motion.div>

        {/* AI Innovation */}
        <motion.div 
          className="bg-gray-100 p-8 flex flex-col items-center justify-center w-full md:w-1/3 rounded-lg shadow-md"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <FaLightbulb className="w-12 h-12 mb-4" style={{ fill: "url(#gradient)" }} />
          <h2 className="text-gray-900 text-2xl font-semibold mb-4 text-center">AI Innovation</h2>
          <p className="text-gray-600 text-center">
            Discover cutting-edge AI solutions that revolutionize industries and drive technological advancements for a smarter future.
          </p>
        </motion.div>

        {/* AI-Driven Insights */}
        <motion.div 
          className="bg-gray-100 p-8 flex flex-col items-center justify-center w-full md:w-1/3 rounded-lg shadow-md"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <FaChartLine className="w-12 h-12 mb-4" style={{ fill: "url(#gradient)" }} />
          <h2 className="text-gray-900 text-2xl font-semibold mb-4 text-center">AI-Driven Insights</h2>
          <p className="text-gray-600 text-center">
            Utilize AI-powered analytics to gain real-time insights, optimize strategies, and improve decision-making for business growth.
          </p>
        </motion.div>
      </div>

      {/* 🟢 SVG Gradient Definition (IMPORTANT) */}
      <svg width="0" height="0">
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop stopColor="#57007B" offset="0%" />
          <stop stopColor="#F76680" offset="100%" />
        </linearGradient>
      </svg>
    </div>
    </div>
  );
};

export default AIEnhancedBusinessComponent;
