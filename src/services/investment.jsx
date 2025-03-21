import React from "react";
import { FaBriefcase } from "react-icons/fa";

export default function BusinessSetup() {
  const handleBookNow = (e) => {
    e.preventDefault();
    window.location.href = "/bookNow";
  };
  return (
    <div className="p-8">
      {/* Title */}
      <h1 className="text-3xl font-bold">
        Investment & <span className="text-gradient">Business Setup</span>
      </h1>

      <div className="flex flex-col lg:flex-row gap-8 mt-8">
        {/* Left Section - Expanded Business Setup Card */}
        <div className="flex-1">
          <div className="bg-white shadow-lg rounded-xl p-6 flex items-start gap-4 h-full">
            <FaBriefcase className="text-[#57007B]" size={100} />
            <div>
              <h2 className="text-2xl font-bold">Business Registration & Advisory</h2>
              <p className="text-gray-600 mt-2">
                Our Investment & Business Setup services simplify the process of starting and managing a business. We guide entrepreneurs through registration, licensing, and strategic planning to ensure a smooth setup.
              </p>
              <ul className="text-gray-500 mt-4 space-y-2 list-disc list-inside">
                <li><strong>Business Registration:</strong> Assisting in registering businesses with the required legal entities and authorities.</li>
                <li><strong>Licensing Services:</strong> Helping secure necessary permits and licenses to operate legally.</li>
                <li><strong>Business Advisory:</strong> Offering expert guidance on structuring, compliance, and market strategies.</li>
                <li><strong>Investment Consultation:</strong> Providing insights on investment opportunities and financial planning.</li>
                <li><strong>Growth Strategy:</strong> Developing plans to scale businesses efficiently and sustainably.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Section - form */}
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