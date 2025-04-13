// src/components/BlogForm.jsx
import React from "react";

export default function BlogForm() {
  return (
    <div className="flex justify-center items-center ">
      <form className="w-full bg-white max-w-lg max-h-[280px] overflow-y-auto space-y-5 p-5 border border-gray-400 rounded-md shadow-sm ">
        <input
          type="text"
          placeholder="Blog Title"
          className="w-full p-2 border border-gray-400 rounded-md text-gray-700 placeholder-gray-400"
        />
        <textarea
          placeholder="Blog Description"
          rows="3"
          className="w-full p-2 border border-gray-400 rounded-md text-gray-700 placeholder-gray-400"
        />
        <textarea
          placeholder="Blog Quote"
          rows="2"
          className="w-full p-2 border border-gray-400 rounded-md text-gray-700 placeholder-gray-400"
        />
        <input
          type="file"
          className="w-full p-2 border border-gray-400 rounded-md text-gray-500"
        />
        <button
          type="submit"
          className="w-full py-2 text-white bg-blue-400 rounded-md hover:bg-blue-500"
        >
          Create Blog
        </button>
      </form>
    </div>
  );
}
