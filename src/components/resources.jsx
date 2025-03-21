import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const resources = [
  {
    id: 1,
    image: "../assets/images/ai.jpeg",
    title: "Leveraging AI Chatbots for Seamless Customer Support",
    route: "/res-leveraging",
    description: "Explore how AI-powered chatbots transform customer interactions, improving efficiency and satisfaction."
  },
  {
    id: 2,
    image: "../assets/images/data.jpeg",
    title: "Building an AI-Powered Booking System for Hotels and Tours",
    route: "/res-booking",
    description: "Discover how AI optimizes hotel and tour bookings with predictive analytics and automation."
  },
  {
    id: 3,
    image: "../assets/images/bot.jpeg",
    title: "Personalized AI Recommendations: Enhancing User Experience",
    route: "/res-recomm",
    description: "Learn how AI-driven recommendations provide a tailored user experience across platforms."
  },
  {
    id: 4,
    image: "../assets/images/chat.jpeg",
    title: "AI-Driven Business Insights: Making Data-Backed Decisions",
    route: "/res-business",
    description: "Uncover how AI analytics empower businesses to make data-driven decisions for success."
  },
];

export default function FeaturedResources() {
  const [expandedId, setExpandedId] = useState(null);
  const navigate = useNavigate();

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
        <h2 className="text-3xl font-bold text-gray-700">AI-Powered</h2>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
          Resources
        </h1>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-aos="fade-down">
        {resources.map((resource) => (
          <motion.div
            key={resource.id}
            className="bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden cursor-pointer"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            onClick={() => setExpandedId(expandedId === resource.id ? null : resource.id)}
          >
            <img src={resource.image} alt={resource.title} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 style={{fontSize:'15px'}} className=" font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
                {resource.title}
              </h3>
              <motion.div
                initial={false}
                animate={{ height: expandedId === resource.id ? "auto" : 0, opacity: expandedId === resource.id ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                className="overflow-hidden"
              >
                {expandedId === resource.id && (
                  <>
                    <p className="text-gray-600 mt-2"style={{fontSize:'14px'}}>{resource.description}</p>
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(resource.route);
                      }}
                      className="text-[12px] mt-4 w-full py-2 text-lg font-semibold rounded-lg text-white bg-gradient-to-r from-[#57007B] to-[#F76680] hover:shadow-md transition duration-300"
                    >
                      Read More
                    </motion.button>
                  </>
                )}
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
