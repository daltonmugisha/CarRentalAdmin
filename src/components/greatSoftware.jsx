import React from "react";
import { motion } from "framer-motion";

const aiFeatures = [
  {
    image: "../assets/images/s1.jpeg",
    profile: "../assets/images/pr1.png",
    name: "Michael Thompson",
    title: "AI-Powered Chatbot for Customer Support",
    description:
      "Enhance customer experience with an AI-driven chatbot that provides instant responses to FAQs, assists with bookings, and guides business registration processes, ensuring seamless communication and engagement.",
    highlight:
      "AI chatbots streamline interactions, reducing response time and improving customer satisfaction.",
    link: "#",
  },
  {
    image: "../assets/images/s2.jpeg",
    profile: "../assets/images/pr2.png",
    name: "Sophia Martinez",
    title: "AI-Driven Booking System for Hotels & Transport",
    description:
      "Optimize travel and hospitality experiences with an AI-powered booking system that personalizes recommendations and simplifies reservations for hotels, transport, and tours, making trip planning effortless.",
    highlight:
      "AI-based automation enhances efficiency, reducing errors and maximizing user convenience.",
    link: "#",
  },
  {
    image: "../assets/images/s3.jpeg",
    profile: "../assets/images/pr3.png",
    name: "Daniel Carter",
    title: "AI-Powered Business Insights & Document Assistance",
    description:
      "Leverage AI to generate business insights, analyze trends, and assist with document preparation for business setup, enabling data-driven decision-making and smoother administrative processes.",
    highlight:
      "AI analytics help businesses gain a competitive edge through intelligent data processing and automation.",
    link: "#",
  },
];

const AiSolutions = () => {
  return (
    <section className="max-w-6xl mx-auto py-12 px-6">
      <div className="w-20 h-1 bg-gradient-to-r from-[#57007B] to-[#F76680] mx-auto mt-2 mb-5"></div>
      <h2 className="text-center text-3xl font-semibold mb-2 text-gray-800">
        Transforming Business with
      </h2>
      <h3 className="text-center text-3xl font-semibold mb-6 bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
        AI-Powered Solutions
      </h3>
      <div className="space-y-10">
        {aiFeatures.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className={`flex flex-col md:flex-row items-center gap-6 ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            <img
              src={feature.image}
              alt={feature.title}
              className="w-full md:w-1/2 rounded-lg object-cover"
            />
            <div className="md:w-1/2 text-center md:text-left">
              <h4 className="font-semibold mb-2 bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent" style={{ fontSize: "20px" }}>
                {feature.title}
              </h4>
              <p className="text-[#2D3748] mb-2" style={{ fontSize: "14px" }}>
                {feature.description}
              </p>
              <div className="flex items-start gap-3 mt-4">
                <div className="w-1 h-full bg-gradient-to-b from-[#57007B] to-[#F76680]"></div>
                <p className="italic text-gray-600 bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent" style={{ fontSize: "13px" }}>
                  "{feature.highlight}"
                </p>
              </div>
              <a href={feature.link} className="bg-gradient-to-b from-[#57007B] to-[#F76680] bg-clip-text text-transparent font-semibold hover:underline mt-4 inline-block">
                Learn more →
              </a>
              <div className="mt-4 flex items-center gap-3">
                <img src={feature.profile} alt={feature.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-gray-700 font-medium">{feature.name}</p>
                  <span className="text-gray-500 text-sm">AI Specialist</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AiSolutions;
