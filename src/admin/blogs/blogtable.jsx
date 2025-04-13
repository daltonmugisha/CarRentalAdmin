// src/components/BlogTable.jsx
import React, { useState } from "react";
import { FaEllipsisV } from "react-icons/fa";

export default function BlogTable() {
  const [dropdownOpen, setDropdownOpen] = useState(null);

  const toggleDropdown = (index) => {
    setDropdownOpen(dropdownOpen === index ? null : index);
  };

  const blogData = [
    {no: 1,title: "My First Blog",description: "This is a blog about frontend development.",quote: "Code is poetry.",image: "../assets/images/conv.jpg",},
    {no: 2,title: "Second Post",description: "Learning React is fun!",quote: "Keep coding.",image: "../assets/images/conv.jpg",},
    {no: 2,title: "Second Post",description: "Learning React is fun!",quote: "Keep coding.",image: "../assets/images/conv.jpg",},
    {no: 2,title: "Second Post",description: "Learning React is fun!",quote: "Keep coding.",image: "../assets/images/conv.jpg",},
    {no: 2,title: "Second Post",description: "Learning React is fun!",quote: "Keep coding.",image: "../assets/images/conv.jpg",},

  ];

  return (
    <div className="w-full h-full bg-[#e2ebff] mt-4">
      <div className="overflow-x-auto max-h-70 bg-white rounded-lg shadow-md">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">No</th>
              <th className="p-3">Title</th>
              <th className="p-3">Description</th>
              <th className="p-3">Quote</th>
              <th className="p-3">Image</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {blogData.map((blog, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-3">{blog.no}</td>
                <td className="p-3">{blog.title}</td>
                <td className="p-3">{blog.description}</td>
                <td className="p-3 italic text-blue-600">{blog.quote}</td>
                <td className="p-3">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-16 h-10 object-cover rounded"
                  />
                </td>
                <td className="p-3 relative">
                  <button onClick={() => toggleDropdown(index)}>
                    <FaEllipsisV />
                  </button>
                  {dropdownOpen === index && (
                    <div className="absolute right-0 mt-2 w-28 bg-white border rounded shadow z-10">
                      <button className="block w-full text-left px-4 py-2 text-green-600 hover:bg-gray-100">
                        Edit
                      </button>
                      <button className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100">
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
