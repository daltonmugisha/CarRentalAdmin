import React, { useState } from 'react';
import BookingDetailsTransport from './bookingdetails';
// import BookingDetailsTransport from './bookingdetails';

const SmallFormTransport = () => {
  const [bookingFor, setBookingFor] = useState("myself");
  const [otherPersonName, setOtherPersonName] = useState("");
  const [showFinalDetails, setShowFinalDetails] = useState(false); // New state for toggling visibility

  const handleNext = () => {
    setShowFinalDetails(true); // Set to true when the button is clicked
  };

  if (showFinalDetails) {
    return <BookingDetailsTransport/>; 
  }

  return (
    <div className="p-4 border border-gray-300 rounded-lg shadow-lg bg-white max-w-[440px] w-full mx-auto">
      <h2 className="text-sm font-semibold mb-3 text-gray-800">Your Details</h2>
      <div className="grid sm:grid-cols-2 gap-2">
        <input type="text" placeholder="First Name" className="p-1 text-xs border border-gray-300 rounded text-gray-500" />
        <input type="text" placeholder="Last Name" className="p-1 text-xs border border-gray-300 rounded text-gray-500" />
        <input type="email" placeholder="Email Address" className="p-1 text-xs border border-gray-300 rounded text-gray-500 sm:col-span-2" />
      </div>

      <hr className="my-3 border-gray-300" />

      <h2 className="text-sm font-semibold mb-3 text-gray-800">Your Address</h2>
      <div className="grid sm:grid-cols-2 gap-2">
        <input type="text" placeholder="Address" className="p-1 text-xs border border-gray-300 rounded text-gray-500 sm:col-span-2" />
        <input type="text" placeholder="City" className="p-1 text-xs border border-gray-300 rounded text-gray-500" />
        <input type="text" placeholder="Zip Code" className="p-1 text-xs border border-gray-300 rounded text-gray-500" />
        <select className="p-1 text-xs border border-gray-300 rounded sm:col-span-2 text-gray-500">
          <option>Country/Region</option>
        </select>
        <div className="flex gap-2 sm:col-span-2">
          <select className="p-1 text-xs border border-gray-300 rounded w-1/3 text-gray-500">
            <option>+250</option>
          </select>
          <input type="text" placeholder="Phone Number" className="p-1 text-xs border border-gray-300 rounded w-2/3 text-gray-500" />
        </div>
      </div>

      <hr className="my-3 border-gray-300" />

      <h2 className="text-sm font-semibold mb-3 text-gray-800">Who are you booking for?</h2>
      <div className="space-y-1 text-gray-500">
        <label className="flex items-center space-x-1">
          <input type="radio" name="bookingFor" value="myself" checked={bookingFor === "myself"} onChange={(e) => setBookingFor(e.target.value)} />
          <span className="text-xs">Myself</span>
        </label>
        <label className="flex items-center space-x-1">
          <input type="radio" name="bookingFor" value="someoneElse" checked={bookingFor === "someoneElse"} onChange={(e) => setBookingFor(e.target.value)} />
          <span className="text-xs">Someone Else</span>
        </label>
      </div>

      {bookingFor === "someoneElse" && (
        <div className="mt-3">
          <p className="text-black font-semibold text-xs">Name for someone you are booking for:</p>
          <input
            type="text"
            placeholder="Enter their name"
            value={otherPersonName}
            onChange={(e) => setOtherPersonName(e.target.value)}
            className="p-1 text-xs mt-2 border border-gray-300 rounded w-full text-gray-500"
          />
        </div>
      )}

      <button onClick={handleNext} className="mt-4 px-3 py-1 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white text-xs rounded-lg shadow-lg w-full sm:w-auto">
        Next: Final Details
      </button>
    </div>
  );
};

export default SmallFormTransport;
