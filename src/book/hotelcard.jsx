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
          className="w-full  mt-5 max-w-[600px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[600px] xl:max-w-[600px] px-4 sm:px-6"
        >
          <div className="bg-white border border-gray-700 rounded-lg shadow-lg overflow-hidden">
          <div className="w-full bg-white border border-gray-700 rounded-lg shadow-lg flex flex-col sm:flex-row sm:h-40">
              {/* Left: Image */}
              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-full sm:w-1/3 sm:h-full object-cover rounded-t-lg sm:rounded-l-lg"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
                {/* Middle: Name & Rating */}
                <div className="w-full sm:w-1/3 px-4 text-center sm:text-left">
                  <h2 className="text-xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
                    {hotel.name}
                  </h2>
                  <p className="text-gray-600 text-sm">{hotel.description}</p>
                  <div className="flex justify-center items-center space-x-2 mt-2">
                    <span className="text-yellow-400 text-lg">{hotel.address}</span>
                    <span className="text-yellow-400 text-lg">{hotel.priceRange}</span>
                  </div>
                </div>

                {/* Right: Address, Price & Button */}
                <div className="w-full sm:w-1/3 p-4 sm:text-right">
                <span className="block text-gray-700 text-sm">{hotel.address}</span>
                <span className="block text-gray-700 text-sm font-bold">{hotel.priceRange}</span>
                <button
                  className="mt-3 w-[120px] px-4 py-2 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white font-semibold rounded-lg"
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
