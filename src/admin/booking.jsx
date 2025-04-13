// src/components/Booking.jsx
import React, { useState } from "react";
import { FaHotel, FaBuilding, FaBusAlt } from "react-icons/fa"; // You can replace these with relevant icons
import ApartmentBooking from "./Booking/apartment";
import HotelBooking from "./Booking/hotel";
import TransportBooking from "./Booking/transport";

export default function Booking() {
  // State to track selected card
  const [selectedCard, setSelectedCard] = useState("Hotel");

  // Define the content for each card (this can be replaced with actual component imports)
  const renderCardInfo = (cardType) => {
    switch (cardType) {
      case "Hotel":
        return <HotelBooking />;
      case "Apartment":
        return <ApartmentBooking />;
      case "Transport":
        return <TransportBooking />;
      default:
        return null;
    }
  };
  

  return (
    <div className="w-full p-6">
      <h2 className="text-xl font-bold text-blue-500 mb-4">Booking Section</h2>

      {/* Cards Row */}
      <div className="flex  space-x-4 mb-6">
        {/* Hotel Card */}
        <div
          className={`flex-1 p-4 border-b-2 cursor-pointer rounded-[10px]  ${
            selectedCard === "Hotel" ? "bg-blue-50" : "bg-white"
          }`}
          onClick={() => setSelectedCard("Hotel")}
        >
          <div className="flex justify-between items-center">
            <div style={{borderRadius:'10px'}}>
              <h3 className="text-lg text-gray-600 font-bold">Hotels</h3>
              <p className="text-sm text-gray-700">10</p>
              <p className="text-sm text-gray-500">Total: 50</p>
            </div>
            <FaHotel className="text-blue-400 text-3xl" />
          </div>
        </div>

        {/* Apartment Card */}
        <div
          className={`flex-1 p-4 border-b-2 cursor-pointer rounded-[10px] ${
            selectedCard === "Apartment" ? "bg-blue-50" : "bg-white"
          }`}
          onClick={() => setSelectedCard("Apartment")}
        >
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg text-gray-600 font-bold">Apartments</h3>
              <p className="text-sm text-gray-700">Counter: 15</p>
              <p className="text-sm text-gray-500">Total: 30</p>
            </div>
            <FaBuilding className="text-blue-400 text-3xl" />
          </div>
        </div>

        {/* Transport Card */}
        <div
          className={`flex-1 p-4 border-b-2 cursor-pointer rounded-[10px]  ${
            selectedCard === "Transport" ? "bg-blue-50" : "bg-white"
          }`}
          onClick={() => setSelectedCard("Transport")}
        >
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg text-gray-600 font-bold">Transport</h3>
              <p className="text-sm text-gray-700">Counter: 5</p>
              <p className="text-sm text-gray-500">Total: 12</p>
            </div>
            <FaBusAlt className="text-blue-400 text-3xl" />
            </div>
          </div>
      </div>

      {/* Render Info Based on Selected Card */}
      <div className="mt-6">
        {renderCardInfo(selectedCard)}
      </div>
    </div>
  );
}
