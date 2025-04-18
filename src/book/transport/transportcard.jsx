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
    <div className="border w-full mb-10 rounded-lg p-4">
      <div className="flex flex-col items-center space-y-6 w-full">
        {transport.map((transportItem, index) => (
          <div key={index} className="w-full">
          <div style={{borderRadius:'8px'}} className="bg-white border md:-ml-5 border-gray-500 rounded-lg shadow-lg overflow-hidden">
          <div className="w-full bg-white rounded-lg shadow-lg flex flex-col sm:flex-row">
            {/* Left: Image */}
            <img
                src={transportItem.image}
                alt={transportItem.name}
                className="w-full sm:w-1/3 p-5 sm:h-full object-cover"
                style={{ maxWidth: '100%', height: 'auto',borderLeftTopRadius:'5' }}
              />
              {/* Middle: Company Name */}
              <div className="w-full sm:w-1/3 p-4 text-center sm:text-left ">
                {/* <p className="text-gray-700 font-bold text-[20px]">Company Name</p> */}
                <h2 className="text-xl font-semibold bg-[#188bff] bg-clip-text text-transparent">
                  {transportItem.companyName}
                </h2>
              </div>
              {/* Right: Address & Button */}
              <div className="w-full sm:w-1/3 p-4 text-center sm:text-right sm:ml-6">
                <p className="text-gray-700 font-bold text-[20px]">Address</p>
                <p className="text-sm text-gray-600">{transportItem.address}</p>
                <button
                  onClick={() => handleContactNow(transportItem)} // Pass the selected transport details here
                  className="mt-2 px-4 py-2 bg-[#188bff] text-white rounded-lg"
                >
                  Contact Now
                </button>
              </div>
            </div>
          </div>
   </div>
        ))}
      </div>
    </div>
  );
};

export default TransportCard;
