import React, { useState, useEffect } from "react";
import apartmentsInfo from "./apartmentInfo";

const ApartmentCard = ({ bookApartment }) => {
  const [apartments, setApartments] = useState([]);

  useEffect(() => {
    setApartments(apartmentsInfo);
  }, []);

  const handleBookNow = (apartment) => {
    bookApartment(apartment); // This will pass the apartment data back to the parent component
  };

  return (
    <div className="border w-full sm:w-[37pc] mb-10 rounded-lg p-4">
      <div className="flex flex-col items-center space-y-6 w-full">
        {apartments.map((apartment, index) => (
          <div key={index} className="w-full">
            <div className="w-full bg-white border border-gray-700 rounded-lg shadow-lg flex flex-col sm:flex-row sm:h-40">
              {/* Left: Image */}
              <img
                src={apartment.image}
                alt={apartment.name}
                className="w-full sm:w-1/3 sm:h-full object-cover rounded-t-lg sm:rounded-l-lg"
                style={{ maxWidth: '100%', height: 'auto' }}
              />

                {/* Middle: Name & Rating */}
                <div className="w-full sm:w-1/3 px-4 text-center sm:text-left">
                  <h2 className="text-xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
                    {apartment.name}
                  </h2>
                  <div className="flex justify-center items-center space-x-2 mt-2">
                    <span className="text-yellow-400 text-lg">{apartment.rating}</span>
                    <span className="text-yellow-400 text-lg">★★★★</span>
                  </div>
                </div>

                {/* Right: Address, Price & Button */}
                <div className="w-full sm:w-1/3 p-4 sm:text-right">
                <p className="text-sm text-gray-600">{apartment.address}</p>
                <p className="mt-1 text-sm text-gray-600">{apartment.priceRange}</p>
                <button
                  className="mt-2 px-4 py-2 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white rounded-lg"
                  onClick={() => handleBookNow(apartment)}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApartmentCard;
