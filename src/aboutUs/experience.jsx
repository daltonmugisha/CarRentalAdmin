import React from 'react';
import { FaRobot, FaChartLine, FaCalendarAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function ExperienceComponent() {
  const features = [
    { name: 'AI Chatbots', level: '90%', icon: <FaRobot className="text-[#57007B] w-6 h-6" /> },
    { name: 'AI-Powered Booking', level: '85%', icon: <FaCalendarAlt className="text-[#57007B] w-6 h-6" /> },
    { name: 'Business Analytics', level: '80%', icon: <FaChartLine className="text-[#57007B] w-6 h-6" /> },
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: -50 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-white py-16 px-6 md:px-12 lg:px-24 flex flex-col items-center w-full text-gray-800"
    >
      <h2 className="text-3xl text-gray-700 font-bold text-center mb-10">
      What Makes <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Us Different
        </span>
      </h2>
      
      <div className="flex flex-col md:flex-row items-center w-full gap-10">
        <div className="md:w-1/2 md:pr-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-700 mb-6">
            <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">AI-Powered</span> Business Automation & Optimization
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Our AI-driven solutions enhance automation, improve customer experience, and streamline operations. 
            From AI-powered chatbots to automated booking systems, we optimize business processes for efficiency and growth.
          </p>

          {features.map((feature, index) => (
            <div key={index} className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="flex items-center gap-2 text-lg text-gray-800">{feature.icon} {feature.name}</span>
                <span className="text-gray-700 font-semibold">{feature.level}</span>
              </div>
              <div className="w-full bg-gray-300 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-[#57007B] to-[#F76680] h-2 rounded-full"
                  style={{ width: feature.level }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="md:w-1/2">
          <img
            src="../assets/images/ai.jpeg"
            alt="AI Business Automation"
            className="w-full h-[400px] rounded-2xl shadow-lg object-cover"
          />
        </div>
      </div>
    </motion.section>
  );
}
