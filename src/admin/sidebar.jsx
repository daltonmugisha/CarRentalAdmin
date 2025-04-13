// src/components/Sidebar.jsx
import React from "react";
import {
  FaHome,
  FaBookOpen,
  FaEnvelope,
  FaBlog,
  FaQuestionCircle,
} from "react-icons/fa";

const menuItems = [
  { name: "Home", icon: <FaHome /> },
  { name: "Booking", icon: <FaBookOpen /> },
  { name: "Messages", icon: <FaEnvelope /> },
  { name: "Blogs", icon: <FaBlog /> },
  { name: "FAQs", icon: <FaQuestionCircle /> },
];

export default function Sidebar({ activeMenu, setActiveMenu }) {
  return (
    <div className="w-64 bg-white h-full shadow-md hidden sm:block">
      <nav className="flex flex-col py-4">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveMenu(item.name)}
            className={`flex items-center px-6 py-3 text-sm font-medium text-left transition-all duration-200 ${
              activeMenu === item.name
                ? 'bg-[#e2ebff] text-blue-500 font-semibold'
                : 'text-gray-600 hover:bg-[#e2ebff]'
            }`}
          >
            <span
              className={`mr-3 text-lg ${
                activeMenu === item.name ? 'text-blue-500' : 'text-blue-400'
              }`}
            >
              {item.icon}
            </span>
            {item.name}
          </button>
        ))}
      </nav>
    </div>
  );
}
