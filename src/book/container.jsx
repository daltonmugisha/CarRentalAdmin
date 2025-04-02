import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import HotelCard from "./hotelcard";
import HotelMore from "./hotelmore";
import ApartmentCard from "./apartments/apartmentcard";
import ApartmentMore from "./apartments/apartmentmore";
import TransportCard from "./apartments/transport/transportcard";
import TransportMore from "./apartments/transport/transportmore";

const ContainerWithButtons = () => {
  const [activeComponent, setActiveComponent] = useState("hotel");
  const [bookedHotel, setBookedHotel] = useState(null);
  const [bookedApartment, setBookedApartment] = useState(null);
  const [bookedTransport, setBookedTransport] = useState(null);

  const handleClick = (component) => {
    setActiveComponent(component);
    if (component !== "hotel") setBookedHotel(null);
    if (component !== "apartments") setBookedApartment(null);
    if (component !== "transport") setBookedTransport(null);
  };

  const bookHotel = (hotel) => {
    setBookedHotel(hotel);
  };

  const bookApartment = (apartment) => {
    setBookedApartment(apartment);
  };

  const bookTransport = (transportItem) => {
    setBookedTransport(transportItem);
  };

  return (
    <div className="flex flex-col sm:flex-row">
      <div className="relative p-6 mt-5 ml-5 max-w-full sm:max-w-[700px] sm:max-h-[500px] border-r border-gray-700 flex-grow overflow-y-auto">
        {/* Buttons */}
        <div className="absolute top-0 left-0 space-x-4 sm:space-x-6">
          {["hotel", "apartments", "transport"].map((type) => (
            <button
              key={type}
              style={{ borderRadius: "10px" }}
              className={`px-4 sm:px-6 py-2 rounded text-center font-bold transition-all ${
                activeComponent === type
                  ? "bg-gradient-to-r from-[#57007B] to-[#F76680] text-white"
                  : "bg-gray-300 text-gray-700"
              }`}
              onClick={() => handleClick(type)}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="mt-16 -ml-6 flex items-center border border-gray-700 shadow-md rounded-lg p-2 w-full sm:w-[600px] bg-white">
        <FaSearch className="text-gray-300 mr-3" />
        <input
        type="text"
       placeholder="Search anything"
       className="w-full text-gray-700 outline-none bg-transparent"
       />
       </div>


        {/* Keep listing items visible */}
        <div className="mt-10 -ml-5 space-y-6 w-full">
          {activeComponent === "hotel" && <HotelCard bookHotel={bookHotel} />}
          {activeComponent === "apartments" && <ApartmentCard bookApartment={bookApartment} />}
          {activeComponent === "transport" && <TransportCard bookTransport={bookTransport} />}
        </div>
      </div>

      {/* Right Section for Detailed View */}
      <div className="bg-white p-4 mb-5 mt-6 sm:mt-25 ml-4 rounded w-full sm:w-[600px] max-h-[430px] overflow-y-auto">
        {activeComponent === "hotel" && bookedHotel && <HotelMore bookedHotel={bookedHotel} />}
        {activeComponent === "apartments" && bookedApartment && <ApartmentMore bookedApartment={bookedApartment} />}
        {activeComponent === "transport" && bookedTransport && <TransportMore bookedTransport={bookedTransport} />}
      </div>
    </div>
  );
};

export default ContainerWithButtons;
