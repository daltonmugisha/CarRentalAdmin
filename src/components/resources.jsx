import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from "react-i18next";

import investImg from "/assets/images/invest.jpg";
import tuImg from "/assets/images/tu.jpg";
import kg1Img from "/assets/images/kg1.jpg";

const blogPostsRoutes = [
  "/blog-investment",
  "/blog-travel-tips",
  "/blog-business",
];

const blogPostsImages = [investImg, tuImg, kg1Img];

export default function Blog() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-out", once: true });
  }, []);

  const posts = t("blog.posts", { returnObjects: true });

  return (
    <motion.section
      className="py-10 px-5"
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="w-20 h-1 bg-[#188bff] mx-auto mt-2 mb-5"></div>

      {/* Header Section */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-700">{t("blog.header.title1")}</h2>
        <h1 className="text-3xl font-bold bg-[#188bff] bg-clip-text text-transparent">
          {t("blog.header.title2")}
        </h1>
      </div>

      {/* Blog Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-down">
        {posts.map((post, index) => (
          <motion.div
            key={index}
            className="bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden cursor-pointer"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img src={blogPostsImages[index]} alt={post.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-lg font-semibold bg-[#188bff] bg-clip-text text-transparent">
                {post.title}
              </h3>
              <p className="text-gray-600 mt-2 text-sm">{post.description}</p>
              <motion.button
                onClick={() => navigate(blogPostsRoutes[index])}
                className="text-sm mt-4 w-full py-2 text-lg font-semibold rounded-lg text-white bg-[#188bff] hover:shadow-md transition duration-300"
              >
                {post.button}
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
