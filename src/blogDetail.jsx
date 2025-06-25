import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axios from "axios";

export default function BlogDetail() {
  const { title } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axios.get("https://switchiify.net.rw/bonetProject/backend/public/blogs");

        const found = response.data.data.find(
          (item) => item.title === decodeURIComponent(title)
        );

        setBlog(found || null);
      } catch (error) {
        console.error("Failed to fetch blog detail:", error);
        setBlog(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [title]);

  if (loading) return <p className="text-center mt-8">Loading...</p>;
  if (!blog) return <p className="text-center mt-8 text-red-600">Blog not found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow mt-6">
      <h1 className="text-3xl font-bold mb-4 text-center text-[#188bff]">
        {blog.title}
      </h1>

      {blog.image && (
        <img
          src={`https://switchiify.net.rw/bonetProject/backend/public/${blog.image}`}
          alt={blog.image}
          className="w-full h-64 object-cover rounded-md mb-4"
        />
      )}

      {blog.quote && (
        <blockquote className="italic text-gray-600 text-center mb-4 border-l-4 border-blue-500 pl-4">
          "{blog.quote}"
        </blockquote>
      )}

      {blog.description ? (
        <p className="text-gray-800 leading-relaxed whitespace-pre-line">
          {blog.description}
        </p>
      ) : (
        <p className="text-gray-500">No description available.</p>
      )}
    </div>
  );
}
