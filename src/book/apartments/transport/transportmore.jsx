import React, { useState } from 'react';
import SmallFormTransport from './userdetails';

const TransportMore = ({ bookedTransport }) => {
  const [showNextComponent, setShowNextComponent] = useState(false);

  const handleContinueClick = () => {
    setShowNextComponent(true);
  };

  if (!bookedTransport) {
    return (
      <div className="text-center p-4 bg-white border border-gray-700 rounded-lg shadow-lg">
        <p className="text-gray-600">No transport booked yet.</p>
      </div>
    );
  }

  if (showNextComponent) {
    return (
      <div className="flex justify-center items-center h-full mt-5 flex-col">
        <p className="mb-4 text-gray-700 font-bold">Please fill out this form to continue your transport booking</p>
        <SmallFormTransport />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center bg-white border border-gray-700 rounded-lg shadow-lg p-6">
      <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#57007B] to-[#F76680] font-bold text-2xl mb-4">
        Booked Transport Details
      </h2>

      {/* Transport Info */}
      <div className="flex flex-col sm:flex-row items-center mb-4 w-full">
        {/* Transport Image */}
        <img
          src={bookedTransport.image}
          alt={bookedTransport.companyName}
          className="w-[150px] h-[150px] object-cover rounded-lg mb-4 sm:mb-0 sm:mr-6"
        />

        {/* Transport Details */}
        <div className="text-center sm:text-left">
          <h3 className="text-lg font-semibold text-gray-800">{bookedTransport.companyName}</h3>
          <p className="text-sm text-gray-600">{bookedTransport.description}</p>
          <p className="text-sm text-gray-700 font-bold mt-2">{bookedTransport.priceRange}</p>
          <p className="text-sm text-gray-700">{bookedTransport.address}</p>
        </div>
      </div>

      {/* Continue Button */}
      <div className="mt-4 w-full flex justify-center">
        <button
          onClick={handleContinueClick}
          className="bg-gradient-to-r from-[#57007B] to-[#F76680] text-white font-bold px-6 py-2 rounded text-center"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default TransportMore;
