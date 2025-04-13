// src/components/Header.js
import React from "react";
import { FaBell, FaUser } from "react-icons/fa";

export default function HeaderTop() {
  return (
    <div className="flex items-center border-b border-gray-300 justify-between px-4 py-3 bg-white shadow-sm">
      {/* Left: Logo + Name */}
      <div className="flex items-center space-x-2">
        {/* <div className="w-8 h-8 bg-gray-200 rounded-full" /> */}
      <img src="/assets/images/logo.png" alt="Logo" className="w-10 h-9 rounded-full" />
        <h1 className="text-lg font-bold text-[#188bff]">
          Bonet Elite Services
        </h1>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center space-x-4">
        <div className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-full">
          <FaBell className="text-blue-400" />
        </div>
        <div className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-full">
          <FaUser className="text-blue-400" />
        </div>
      </div>
    </div>
  );
}
