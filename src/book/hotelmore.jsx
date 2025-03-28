import React, { useState } from 'react';
import SmallForm from './userdetails';

const HotelMore = ({ bookedHotel }) => {
  const [showNextComponent, setShowNextComponent] = useState(false);

  const handleContinueClick = () => {
    setShowNextComponent(true);
  };

  if (!bookedHotel) {
    return (
      <div className="text-center p-4 bg-white border border-gray-700 rounded-lg shadow-lg">
        <p className="text-gray-600">No hotel booked yet.</p>
      </div>
    );
  }

  if (showNextComponent) {
    // You can replace the following with the actual next component you want to display
    return (
      <div className="flex justify-center items-center h-full mt-5 flex-col">
        <p className="mb-4 text-gray-700 font-bold">Please fill out this form to continue your booking process</p>
        <SmallForm/>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center bg-white border border-gray-700 rounded-lg shadow-lg p-6 sm:p-8">
      <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#57007B] to-[#F76680] font-bold text-2xl sm:text-3xl mb-4">
        Booked Hotel Details
      </h2>

      <div className="flex flex-col sm:flex-row items-center sm:space-x-6 mb-4">
        {/* Hotel Image */}
        <img
          src={bookedHotel.image}
          alt={bookedHotel.name}
          className="w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] object-cover rounded-lg mb-4 sm:mb-0"
        />

        {/* Hotel Info */}
        <div className="sm:ml-6 text-center sm:text-left">
          <h3 className="text-lg font-semibold text-gray-800">{bookedHotel.name}</h3>
          <p className="text-sm text-gray-600">{bookedHotel.description}</p>
          <p className="text-sm text-gray-700 font-bold mt-2">{bookedHotel.priceRange}</p>
          <p className="text-sm text-gray-700">{bookedHotel.address}</p>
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

export default HotelMore;
