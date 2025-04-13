// src/components/Home.jsx
import React from "react";
import { FaBookOpen, FaBlog, FaEnvelope, FaQuestionCircle } from "react-icons/fa";

export default function Home() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

  const cards = [
    {
      name: "Booking",
      count: 25,
      total: 100,
      icon: <FaBookOpen className="text-blue-400 text-3xl" />,
    },
    {
      name: "Blogs",
      count: 10,
      total: 50,
      icon: <FaBlog className="text-blue-400 text-3xl" />,
    },
    {
      name: "Messages",
      count: 18,
      total: 60,
      icon: <FaEnvelope className="text-blue-400 text-3xl" />,
    },
    {
      name: "FAQs",
      count: 5,
      total: 20,
      icon: <FaQuestionCircle className="text-blue-400 text-3xl" />,
    },
  ];

  return (
    <div className="w-full p-5">
      <p className="text-xl font-semibold text-gray-600 mb-6">
        {greeting}, <span className="text-blue-500">Bonet</span>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div
            key={card.name}
            className="flex justify-between items-center bg-white rounded-[10px] shadow-md p-4"
          >
            {/* Left Section */}
            <div>
              <p className="text-sm text-gray-500">{card.name}</p>
              <h2 className="text-2xl font-bold text-gray-800">{card.count}</h2>
              <p className="text-xs text-gray-400">Total: {card.total}</p>
            </div>

            {/* Right Section */}
            <div className="w-12 h-12 flex items-center justify-center">
              {card.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
