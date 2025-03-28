import React, { useState } from 'react';
import BookingOverlay from './lasttransport';
// import BookingOverlay from "./lastapartment";

const BookingDetailsTransport = ({ selectedTransport, travelDate, returnDate, setTravelDate, setReturnDate, setOpen, checked1, setChecked1, checked2, setChecked2 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [seats, setSeats] = useState(1);
  const [showNextComponent, setShowNextComponent] = useState(false);

  const handleIncrement = (setter, currentValue) => setter(currentValue + 1);
  const handleDecrement = (setter, currentValue) => {
    if (currentValue > 1) setter(currentValue - 1);
  };
  
  const handleContinueClick = () => {
    setShowNextComponent(true);
  };
  
  if (showNextComponent) {
    return (
      <div className="flex justify-center items-center h-full mt-5 flex-col">
        <BookingOverlay/>
      </div>
    );
  }

  return (
    <div className="mt-30">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="space-y-6">
          <div className="p-4 border border-gray-300 rounded-lg shadow-lg bg-white">
            <h2 className="text-1xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680]">Select Travel Dates</h2>
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="p-2 border border-gray-300 rounded w-full text-gray-500 mb-4"
            />
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className="p-2 border border-gray-300 rounded w-full text-gray-500"
            />
          </div>
          
          <div className="p-4 border border-gray-300 rounded-lg shadow-lg bg-white">
            <h2 className="text-1xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680]">Booking Summary</h2>
            <p className="text-gray-600" style={{ fontSize: '14px' }}>Transport: {selectedTransport || "No transport selected"}</p>
            <p className="text-gray-600" style={{ fontSize: '14px' }}>Travel Date: {travelDate || "Not selected"}</p>
            <p className="text-gray-600" style={{ fontSize: '14px' }}>Return Date: {returnDate || "Not selected"}</p>
          </div>
          
          <div className="p-4 border border-gray-300 rounded-lg shadow-lg bg-white mt-6">
            <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer bg-gradient-to-r from-[#57007B] to-[#F76680] text-white p-3 rounded-lg">
              <div className="flex items-center">
                <span>Seats</span>
              </div>
              <div className="flex items-center">
                <span>Seats: {seats}</span>
              </div>
            </div>
            {isOpen && (
              <div className="mt-4 p-4 bg-white shadow-lg rounded-lg">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Number of Seats</h3>
                  <div className="flex items-center space-x-4">
                    <button onClick={() => handleDecrement(setSeats, seats)} className="text-gray-500">-</button>
                    <span>{seats}</span>
                    <button onClick={() => handleIncrement(setSeats, seats)} className="text-gray-500">+</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="p-4 border border-gray-300 rounded-lg shadow-lg bg-white">
            <h2 className="text-1xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680] mb-3">No payment details required</h2>
            <p className="text-gray-700" style={{ fontSize: '14px' }}>
              Your payment will be handled by {selectedTransport || "No transport selected"}, so you don’t need to enter any payment details for this booking.
            </p>
          </div>
          <div className="p-4 border border-gray-300 rounded-lg shadow-lg bg-white">
            <label className="flex items-start space-x-3 mb-2">
              <input type="checkbox" className="w-5 h-5 text-blue-600" onChange={() => setChecked1(!checked1)} />
              <span className="text-gray-700" style={{ fontSize: '14px' }}>
                I consent to receiving marketing emails from boneteliteservice.com, including promotions, personalized recommendations, rewards, travel experiences, and updates about boneteliteservice services.
              </span>
            </label>
            <label className="flex items-start space-x-3 mb-8">
              <input type="checkbox" className="w-5 h-5 text-blue-600" onChange={() => setChecked2(!checked2)} />
              <span className="text-gray-700" style={{ fontSize: '14px' }}>
                I consent to receiving marketing emails from boneteliteservice, including promotions, personalized recommendations, rewards, travel experiences, and updates about boneteliteservice Transport Limited’s services.
              </span>
            </label>
            <p className="text-gray-700 text-sm mb-4">
              Your booking is directly with the transport provider: {selectedTransport || "No transport selected"}, and by completing this booking, you agree to the booking conditions, general terms, and privacy policy.
            </p>
            <div className="flex space-x-4">
              <button style={{ fontSize: '13px', width: '20pc', height: '3pc' }} className="hover:bg-gradient-to-r from-[#57007B] to-[#F76680] hover:text-white text-gray-700 px-4 py-2 font-bold border border-gray-300 rounded bg-gray-200">
                Check booking
              </button>
              <button onClick={handleContinueClick} style={{ fontSize: '13px', width: '20pc', height: '3pc' }} className="hover:bg-gradient-to-r from-[#57007B] to-[#F76680] hover:text-white text-gray-700 px-4 py-2 font-bold border border-gray-300 rounded bg-gray-200">
                Complete booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetailsTransport;