import React from "react";
import { FaUsers } from "react-icons/fa";

export default function HRSupport() {
  const handleBookNow = (e) => {
    e.preventDefault();
    window.location.href = "/bookNow";
  };
  return (
    <div className="p-8">
      {/* Title */}
      <h1 className="text-3xl font-bold">
        Human <span className="text-gradient">Support</span>
      </h1>

      <div className="flex flex-col lg:flex-row gap-8 mt-8">
        {/* Left Section - Expanded HR Support Card */}
        <div className="flex-1">
          <div className="bg-white shadow-lg rounded-xl p-6 flex items-start gap-4 h-full">
            <FaUsers className="text-[#57007B]" size={100} />
            {/* <FaUsers size={30} /> */}
            <div>
              <h2 className="text-2xl font-bold">HR & Administrative Support</h2>
              <p className="text-gray-600 mt-2">
                Our HR & Administrative Support services are designed to help businesses build a productive, compliant, and engaged workforce. We provide expert solutions to streamline HR operations and ensure smooth administration.
              </p>
              <ul className="text-gray-500 mt-4 space-y-2 list-disc list-inside">
                <li><strong>Recruitment Services:</strong> We assist in hiring top talent by managing job postings, screening candidates, and conducting interviews.</li>
                <li><strong>HR Policy Development:</strong> We create and implement company policies that align with labor laws and best practices.</li>
                <li><strong>Employee Training Programs:</strong> We offer professional training and skill development programs to enhance employee performance.</li>
                <li><strong>Workforce Compliance:</strong> Ensuring all HR practices meet industry regulations and standards.</li>
                <li><strong>Employee Relations:</strong> Providing guidance on conflict resolution, workplace culture, and engagement strategies.</li>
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
