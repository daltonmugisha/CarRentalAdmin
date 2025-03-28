import React, { useState, useEffect } from "react";
import transportInfo from "./transportInfo";

const TransportCard = ({ bookTransport }) => {
  const [transport, setTransport] = useState([]);

  useEffect(() => {
    setTransport(transportInfo);
  }, []);

  const handleContactNow = (transportItem) => {
    bookTransport(transportItem); // Pass the selected transport details to the parent component
  };

  return (
    <div className="border w-full sm:w-[37pc] mb-10 rounded-lg p-4">
      <div className="flex flex-col items-center space-y-4 w-full">
        {transport.map((transportItem, index) => (
          <div key={index} className="w-full">
            <div className="w-full bg-white border border-gray-500 rounded-lg shadow-lg flex flex-col sm:flex-row items-center sm:items-start h-auto sm:h-40">
              {/* Left: Image */}
              <img
                src={transportItem.image}
                alt={transportItem.companyName}
                className="w-full sm:w-1/3 sm:h-full object-cover rounded-t-lg sm:rounded-l-lg"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
              {/* Middle: Company Name */}
              <div className="w-full sm:w-1/3 p-4 text-center sm:text-left sm:ml-6">
                <p className="text-gray-700 font-bold text-[20px]">Company Name</p>
                <h2 className="text-xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
                  {transportItem.companyName}
                </h2>
              </div>
              {/* Right: Address & Button */}
              <div className="w-full sm:w-1/3 p-4 text-center sm:text-right sm:ml-6">
                <p className="text-gray-700 font-bold text-[20px]">Address</p>
                <p className="text-sm text-gray-600">{transportItem.address}</p>
                <button
                  onClick={() => handleContactNow(transportItem)} // Pass the selected transport details here
                  className="mt-2 px-4 py-2 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white rounded-lg"
                >
                  Contact Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransportCard;
