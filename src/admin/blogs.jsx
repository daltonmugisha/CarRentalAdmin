// src/components/Blogsec.jsx
import React, { useState } from "react";
import { FaBlog, FaPlus } from "react-icons/fa";
import CurrentBlogsList from "./blogs/CurrentBlogsList";
import New from "./blogs/new";
// import New from "./New";
// import CurrentBlogsList from "./CurrentBlogsList";

export default function Blogsec() {
  const [selectedCard, setSelectedCard] = useState("none");

  return (
    <div className="w-full bg-[#e2ebff] h-full p-6">
      <h2 className="text-xl font-bold text-blue-500 mb-6">Blogs Section</h2>

      {/* Top Cards */}
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        {/* Current Blogs Card */}
        <div
          onClick={() => setSelectedCard("current")}
          className={`flex justify-between items-center p-5 rounded-lg shadow-md cursor-pointer w-full md:w-1/2 ${
            selectedCard === "current" ? "bg-blue-50" : "bg-white"
          }`}
        >
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Current Blogs</h3>
            <p className="text-sm text-gray-500">12</p>
            <p className="text-sm text-gray-500">Total: 24</p>
          </div>
          <FaBlog className="text-4xl text-blue-400" />
        </div>

        {/* Add Blog Card */}
        <div
          onClick={() => setSelectedCard("add")}
          className={`flex justify-between items-center p-6 rounded-lg shadow-md cursor-pointer w-full md:w-1/2 ${
            selectedCard === "add" ? "bg-blue-50" : "bg-white"
          }`}
        >
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Add Blog</h3>
            <p className="text-sm text-gray-500">Click to add new blog</p>
          </div>
          <FaPlus className="text-4xl text-blue-400" />
        </div>
      </div>

      {/* Render Info Section */}
        {selectedCard === "add" ? (
          <New />
        ) : selectedCard === "current" ? (
          <CurrentBlogsList/>
        ) : (
          <div className="text-gray-500 text-center py-10">
            <FaBlog className="text-5xl mb-4 mx-auto text-gray-400" />
            <p>Blog info will be displayed here.</p>
          </div>
        )}
      </div>
   
  );
}
