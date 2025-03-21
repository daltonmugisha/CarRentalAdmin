import React from 'react';
import { FaRobot, FaLightbulb } from 'react-icons/fa'; // AI & Innovation Icons
import { motion } from 'framer-motion';

const AboutUs = () => {
    return (
        <div className="w-full flex flex-col bg-white">

            {/* Full-Screen Hero Section */}
            <div className="relative w-full h-screen bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/hero-bg.jpg')" }}>
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-center px-6">
                    <motion.div 
                        initial={{ opacity: 0, y: -50 }} 
                        whileInView={{ opacity: 1, y: 0 }} 
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <div className="bg-gradient-to-r from-[#57007B] to-[#F76680] inline-block text-transparent bg-clip-text">
                            <h1 className="text-4xl lg:text-4xl xl:text-4xl font-bold capitalize leading-tight">
                                AI-Powered Business Automation & Optimization
                            </h1>
                        </div>
                        <p className="text-lg text-gray-200 mt-4">
                            We specialize in AI-driven solutions that enhance automation, improve customer experience, and streamline operations.
                        </p>
                    </motion.div>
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
            </div>

            {/* Content Section */}
            <div className="flex flex-col justify-center p-4 w-full md:w-11/12 flex-wrap xl:flex-nowrap lg:w-8/12 pt-10 items-start gap-16 mx-auto">

                {/* Two Sections in a Single Row */}
                <div className="flex flex-col lg:flex-row gap-20 w-full">

                    {/* Industry Expertise (Left Aligned) */}
                    <motion.div 
                        initial={{ opacity: 0, y: -50 }} 
                        whileInView={{ opacity: 1, y: 0 }} 
                        transition={{ duration: 0.8 }}
                        className="flex-1 flex flex-col items-start text-left gap-6"
                    >
                        <div className="flex items-center gap-6">
                            <FaLightbulb className="w-20 h-20 text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text" />
                            <div className="bg-gradient-to-r from-[#57007B] to-[#F76680] inline-block text-transparent bg-clip-text ml-[-100px]">
                                <h1 className="text-2xl xl:text-3xl capitalize font-bold">
                                    Industry Expertise
                                </h1>
                            </div>
                        </div>
                        <p className="text-zinc-600 text-lg">
                            With years of experience in AI-driven technologies, we provide cutting-edge solutions for businesses, ensuring efficiency, growth, and innovation 
                            in customer engagement and operational management.
                        </p>
                    </motion.div>

                    {/* AI Solutions (Left Aligned) */}
                    <motion.div 
                        initial={{ opacity: 0, y: -50 }} 
                        whileInView={{ opacity: 1, y: 0 }} 
                        transition={{ duration: 0.8 }}
                        className="flex-1 flex flex-col items-start text-left gap-6"
                    >
                        <div className="flex items-center gap-6">
                            <FaRobot className="w-20 h-20 text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text" />
                            <div className="bg-gradient-to-r from-[#57007B] to-[#F76680] inline-block text-transparent bg-clip-text ml-[-150px]">
                                <h1 className="text-2xl xl:text-3xl capitalize font-bold ml-10">
                                    Innovative AI Solutions
                                </h1>
                            </div>
                        </div>
                        <p className="text-zinc-600 text-lg">
                            Our AI features include intelligent chatbots for customer support, AI-powered booking systems, personalized recommendations, 
                            and AI-driven document assistance. We empower businesses with automation to optimize their workflows.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;