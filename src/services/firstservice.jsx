import React from "react";
import { motion } from "framer-motion";

const FirstService = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative w-full h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/your-image.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent inline-block">
          AI-Powered Business Automation
        </h1>
        {/* Subtitle */}
        <p className="text-lg sm:text-xl lg:text-2xl text-white mt-4 max-w-2xl">
          Enhance automation, improve customer experience, and streamline operations with AI-driven tools including chatbots, booking systems, personalized recommendations, and business insights.
        </p>
      </div>
    </motion.div>
  );
};

export default FirstService;
