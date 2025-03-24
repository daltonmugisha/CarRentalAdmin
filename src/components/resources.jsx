import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const blogPosts = [
  {
    id: 1,
    image: "../assets/images/invest.jpg",
    title: "Top Investment Opportunities in Rwanda",
    description: "Discover the most promising investment sectors in Rwanda and how you can tap into them.",
    route: "/blog-investment",
  },
  {
    id: 2,
    image: "../assets/images/tu.jpg",
    title: "Travel Tips for First-Time Visitors",
    description: "Essential travel tips to make your first visit to Rwanda smooth and enjoyable.",
    route: "/blog-travel-tips",
  },
  {
    id: 3,
    image: "../assets/images/kg1.jpg",
    title: "How to Start a Business in Rwanda as a Foreigner",
    description: "A guide on the legal requirements, opportunities, and steps to establish a business in Rwanda.",
    route: "/blog-business",
  },
];

export default function Blog() {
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
        <h2 className="text-3xl font-bold text-gray-700">Explore Our</h2>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
          Blog
        </h1>
      </div>

      {/* Blog Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-down">
        {blogPosts.map((post) => (
          <motion.div
            key={post.id}
            className="bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden cursor-pointer"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
                {post.title}
              </h3>
              <p className="text-gray-600 mt-2 text-sm">{post.description}</p>
              <motion.button
                onClick={() => navigate(post.route)}
                className="text-sm mt-4 w-full py-2 text-lg font-semibold rounded-lg text-white bg-gradient-to-r from-[#57007B] to-[#F76680] hover:shadow-md transition duration-300"
              >
                Read More
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
