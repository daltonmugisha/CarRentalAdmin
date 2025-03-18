import React from "react";
import { FaHotel } from "react-icons/fa";

export default function TravelHospitality() {
  return (
    <div className="p-8">
      {/* Title */}
      <h1 className="text-3xl font-bold">
        Travel & <span className="text-gradient">Hospitality</span>
      </h1>

      <div className="flex flex-col lg:flex-row gap-8 mt-8">
        {/* Left Section - Travel & Hospitality Services */}
        <div className="flex-1">
          <div className="bg-white shadow-lg rounded-xl p-6 flex items-start gap-4 h-full">
            <FaHotel className="text-[#57007B]" size={100} />
            <div>
              <h2 className="text-2xl font-bold">Travel & Hospitality Services</h2>
              <p className="text-gray-600 mt-2">
                We provide exceptional travel and hospitality services, ensuring seamless travel experiences with premium accommodations, transportation, and guided tours.
              </p>
              <ul className="text-gray-500 mt-4 space-y-2 list-disc list-inside">
                <li><strong>Hotel Booking:</strong> Secure the best hotels at competitive rates for your stay.</li>
                <li><strong>Airport Transfers:</strong> Reliable pick-up and drop-off services for stress-free travel.</li>
                <li><strong>Car Rentals:</strong> Choose from a fleet of premium vehicles for convenient mobility.</li>
                <li><strong>Guided Tours:</strong> Explore destinations with expert local guides.</li>
                <li><strong>Customer Support:</strong> 24/7 assistance for a hassle-free travel experience.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Section - Compact Pricing Plans */}
        <div className="flex-1 mt-10">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">
            <span className="text-gray-700">Pricing</span> Plan
          </h2>
          <div className="space-y-4">
            {['Basic', 'Pro', 'Enterprise'].map((plan, index) => (
              <div
                key={index}
                className="p-4 rounded-xl text-white text-sm font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] shadow-md"
              >
                <h3 className="mb-1">{plan} Plan</h3>
                <button className="mt-2 bg-white text-black py-1 px-3 rounded-md font-semibold text-xs">
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
