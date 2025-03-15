import React,{useEffect} from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";

const resources = [
  {
    id: 1,
    image: "../assets/images/ai.jpeg",
    title: "Leveraging AI Chatbots for Seamless Customer Support",
  },
  {
    id: 2,
    image: "../assets/images/data.jpeg",
    title: "Building an AI-Powered Booking System for Hotels and Tours",
  },
  {
    id: 3,
    image: "../assets/images/bot.jpeg",
    title: "Personalized AI Recommendations: Enhancing User Experience",
  },
  {
    id: 4,
    image: "../assets/images/chat.jpeg",
    title: "AI-Driven Business Insights: Making Data-Backed Decisions",
  },
];

export default function FeaturedResources() {
  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-out", once: true });
  }, []);
  return (
    <motion.section
      className="py-10 px-5"
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="w-20 h-1 bg-gradient-to-r from-[#57007B] to-[#F76680] mx-auto mt-2 mb-5"></div>

      {/* Header Section */}
      <div className="text-center mb-8">
        <h2 className="text-lg text-gray-500 uppercase">AI-Powered</h2>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
          Resources
        </h1>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-aos="fade-down">
        {resources.map((resource) => (
          <motion.div
            key={resource.id}
            className="bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={resource.image}
              alt={resource.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
                {resource.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* More Features Button */}
      <div className="flex justify-center mt-8">
        <motion.button
          className="px-6 py-3 text-lg font-semibold rounded-lg border border-gray-300 bg-gradient-to-r from-[#57007B] to-[#F76680] hover:shadow-md transition duration-300"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-white bg-clip-text text-transparent">
            Explore More AI Features
          </span>
        </motion.button>
      </div>
    </motion.section>
  );
}
