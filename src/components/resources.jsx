import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";

const blogPostsImages = [investImg, tuImg, kg1Img];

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
        "http://localhost:8080/bonetProject/backend/public/blogs"
      );

      console.log("API Response:", response.data);

      // Ensure response is an array or has a blogs array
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

      {/* Loading & Error States */}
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
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        data-aos="fade-down"
      >
        {blogs.map((post) => (
          <motion.div
            key={index}
            className="bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden cursor-pointer"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={`http://localhost:8080/bonetProject/backend/src/uploads/${post.image}`}
              alt={'image not displaying'}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-lg font-semibold bg-[#188bff] bg-clip-text text-transparent">
                {post.title}
              </h3>
              <p className="text-gray-600 mt-2 text-sm">{post.quote}</p>
              <motion.button
                onClick={() => navigate(`/blog/${post.title}`)}
                className="mt-4 w-full py-2 text-lg font-semibold rounded-lg text-white bg-[#188bff] hover:shadow-md transition duration-300"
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
