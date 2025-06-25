import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-out", once: true });
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get(
        "https://switchiify.net.rw/bonetProject/backend/public/blogs"
      );
      const blogArray = Array.isArray(response.data.data)
        ? response.data.data
        : response.data.data || [];
      setBlogs(blogArray);
    } catch (err) {
      setError("Failed to load blogs. Please try again later.");
      console.error("Error fetching blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section
      className="py-14 px-5 max-w-7xl mx-auto"
      initial={{ opacity: 0, y: -30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      {/* Section Title */}
      <div className="text-center mb-12">
        <div className="w-20 h-1 bg-[#188bff] mx-auto mb-3"></div>
        <h2 className="text-3xl font-bold text-gray-700">{t("blog.header.title1")}</h2>
        <h1 className="text-4xl font-bold bg-[#188bff] bg-clip-text text-transparent">
          {t("blog.header.title2")}
        </h1>
      </div>

      {/* Loader/Error */}
      {loading && (
        <p className="text-center text-gray-600">Loading blogs...</p>
      )}
      {error && (
        <p className="text-center text-red-500 font-semibold">{error}</p>
      )}
      {!loading && blogs.length === 0 && !error && (
        <p className="text-center text-gray-500">No blog posts available.</p>
      )}

      {/* Blog Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {blogs.map((post, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <img
              src={`https://switchiify.net.rw/bonetProject/backend/public/${post.image}`}
              alt={post.image}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-bold text-[#188bff] line-clamp-2 mb-2">
                {post.title}
                {post.image}
              </h3>
              <p className="text-gray-600 text-sm line-clamp-3">{post.quote}</p>
              <button
                onClick={() => navigate(`/blog/${post.title}`)}
                className="mt-4 w-full bg-[#188bff] hover:bg-[#0f75da] text-white py-2 rounded-md text-sm font-medium transition"
              >
                {post.button || t("View More")}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View More Button */}
      {/* <div className="text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="px-6 py-2 bg-[#188bff] text-white rounded-full shadow-md hover:bg-[#0f75da] transition"
          onClick={() => navigate("/blog")}
        >
          View More 
        </motion.button>
      </div> */}
    </motion.section>
  );
}
