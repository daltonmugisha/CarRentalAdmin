import React from 'react';
import Hotels from './hotelinfo';

const HotelCard = ({ bookHotel }) => {
  const handleBookNow = (hotel) => {
    bookHotel(hotel); // This will pass the hotel data back to the parent component
  };

  return (
    <div className="flex flex-col items-center mb-5 space-y-6 sm:space-y-8">
      {Hotels.map((hotel, index) => (
        <div
          key={hotel.id || index}
          className="w-full mt-5 px-4 sm:px-6"
        >
          <div className="bg-white border md:-ml-7 border-gray-500 rounded-lg shadow-lg overflow-hidden">
          <div className="w-full bg-white rounded-lg shadow-lg flex flex-col sm:flex-row">
              {/* Left: Image */}
              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-full sm:w-1/3 p-5 rounded-lg sm:h-full object-cover "
                style={{ maxWidth: '100%', height: 'auto',borderRadius:'10px' }}
              />
                {/* Middle: Name & Rating */}
                <div className="w-full sm:w-1/2 px-4 text-center sm:text-left">
                  <h2 className="text-xl p-2 font-semibold bg-[#188bff] bg-clip-text text-transparent">
                    {hotel.name}
                  </h2>
                  <p className="text-gray-600  p-2 text-sm">{hotel.description}</p>
                </div>

                {/* Right: Address, Price & Button */}
                <div className="w-full sm:w-1/3 p-4 sm:text-right">
                <span className="block text-gray-700 text-sm">{hotel.address}</span>
                <span className="block text-gray-700 text-sm font-bold">{hotel.priceRange}</span>
                <button
                  className="mt-3 w-[120px] px-4 py-2 bg-[#188bff] text-white font-semibold rounded-lg"
                  onClick={() => handleBookNow(hotel)}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HotelCard;
