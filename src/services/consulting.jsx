import React from "react";
import { FaUsers, FaHandshake } from "react-icons/fa";

export default function Consulting() {
  const handleBookNow = (e) => {
    e.preventDefault();
    window.location.href = "/bookNow";
  };
  return (
    <div className="p-8">
      {/* Title */}
      <h1 className="text-3xl font-bold">
        Business <span className="text-gradient">Consulting</span>
      </h1>

      <div className="flex flex-col lg:flex-row gap-8 mt-8">
        {/* Left Section - Expanded Business Consulting Card */}
        <div className="flex-1">
          <div className="bg-white shadow-lg rounded-xl p-6 flex items-start gap-4 h-full">
            <FaHandshake className="text-[#57007B]" size={100} />
            <div>
              <h2 className="text-2xl font-bold">Business Consulting Services</h2>
              <p className="text-gray-600 mt-2">
                Our Business Consulting services help organizations navigate challenges and seize opportunities through strategic planning and financial insights.
              </p>
              <ul className="text-gray-500 mt-4 space-y-2 list-disc list-inside">
                <li><strong>Business Plans:</strong> Crafting strategic business plans tailored to your company’s goals.</li>
                <li><strong>Project Planning:</strong> Structuring and managing projects for maximum efficiency and success.</li>
                <li><strong>Financial Audits:</strong> Conducting thorough financial assessments to ensure compliance and optimize growth.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Section - Compact Pricing Plans */}
        <div className="flex-1 mt-10">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">
            Your Details
          </h2>
          <form className="space-y-4" onSubmit={handleBookNow}>
            <input
              type="text"
              placeholder="Full Names"
              className="w-full p-3 border border-gray-300 rounded-md placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-[#57007B]"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border border-gray-300 rounded-md placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-[#57007B]"
            />
            <input
              type="text"
              placeholder="Address"
              className="w-full p-3 border border-gray-300 rounded-md placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-[#57007B]"
            />
            <button
              type="submit"
              className="w-full p-3 text-white font-bold rounded-md bg-gradient-to-r from-[#57007B] to-[#F76680]"
            >
              Book Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}