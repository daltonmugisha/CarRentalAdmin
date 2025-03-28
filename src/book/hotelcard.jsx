import React, { useState } from 'react';
import Hotels from './hotelinfo';

const HotelCard = ({ bookHotel }) => {
  const handleBookNow = (hotel) => {
    bookHotel(hotel); // This will pass the hotel data back to the parent component
  };

  return (
    <div className="flex flex-col items-center mb-5 space-y-6 sm:space-y-8">
      {Hotels.map((hotel, index) => (
        <div key={hotel.id || index} className="w-full max-w-[700px] sm:max-w-[500px] bg-white border border-gray-700 rounded-lg shadow-lg overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center p-4 space-x-0 sm:space-x-6">
            <img src={hotel.image} alt={hotel.name} className="w-[120px] h-[120px] object-cover rounded-lg mb-4 sm:mb-0 sm:w-[150px] sm:h-[150px]" />
            <div className="flex-1">
              <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#57007B] to-[#F76680] font-bold text-xl">{hotel.name}</h2>
              <p className="text-gray-600 text-sm">{hotel.description}</p>
            </div>
            <div className="text-right mt-4 sm:mt-0 sm:text-left">
              <span className="block text-gray-700 text-sm">{hotel.address}</span>
              <span className="block text-gray-700 text-sm font-bold">{hotel.priceRange}</span>
              <button className="mt-3 w-[120px] px-4 py-2 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white font-semibold rounded-lg" onClick={() => handleBookNow(hotel)}>
                Book Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HotelCard;
