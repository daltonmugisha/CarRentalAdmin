// src/components/Booking.jsx
import React, { useState } from "react";
import { FaEllipsisV } from "react-icons/fa";

export default function ApartmentBooking() {
  const [dropdownOpen, setDropdownOpen] = useState(null);

  const toggleDropdown = (index) => {
    setDropdownOpen(dropdownOpen === index ? null : index);
  };

  // Sample data (you can replace with dynamic data later)
  const bookings = [
      {no:'1',fullname: "John Doe",email: "john@example.com",address: "123 Main St",city: "Kigali",zipcode: "250",country: "Rwanda",phone: "+250788123456",apartment: "apartment name",checkin: "2025-05-01",checkout: "2025-05-05",guests: 2,},
      {no:'2',fullname: "John Doe",email: "john@example.com",address: "123 Main St",city: "Kigali",zipcode: "250",country: "Rwanda",phone: "+250788123456",apartment: "apartment name",checkin: "2025-05-01",checkout: "2025-05-05",guests: 2,},
      {no:'3',fullname: "John Doe",email: "john@example.com",address: "123 Main St",city: "Kigali",zipcode: "250",country: "Rwanda",phone: "+250788123456",apartment: "apartment name",checkin: "2025-05-01",checkout: "2025-05-05",guests: 2,},
      {no:'4',fullname: "John Doe",email: "john@example.com",address: "123 Main St",city: "Kigali",zipcode: "250",country: "Rwanda",phone: "+250788123456",apartment: "apartment name",checkin: "2025-05-01",checkout: "2025-05-05",guests: 2,},
      {no:'5',fullname: "John Doe",email: "john@example.com",address: "123 Main St",city: "Kigali",zipcode: "250",country: "Rwanda",phone: "+250788123456",apartment: "apartment name",checkin: "2025-05-01",checkout: "2025-05-05",guests: 2,},
      
  ];

  return (
    <div className="w-full bg-[#e2ebff] h-full ">
      <h2 className="text-xl font-bold text-blue-500 mb-4 mt-4">Users Who Booked Apartments</h2>
      <div className="overflow-x-auto max-h-67 bg-white rounded-lg shadow-md">
        <table className="min-w-300 text-sm text-left text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">No</th>
              <th className="p-3">Full Names</th>
              <th className="p-3">Email</th>
              <th className="p-3">Address</th>
              <th className="p-3">City</th>
              <th className="p-3">Zipcode</th>
              <th className="p-3">Country</th>
              <th className="p-3">Phone</th>
              {/* <th className="p-3">Who Booked</th> */}
              <th className="p-3">Apartment</th>
              <th className="p-3">Check-in</th>
              <th className="p-3">Check-out</th>
              <th className="p-3">Guests</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="p-3">{booking.no}</td>
                <td className="p-3">{booking.fullname}</td>
                <td className="p-3">{booking.email}</td>
                <td className="p-3">{booking.address}</td>
                <td className="p-3">{booking.city}</td>
                <td className="p-3">{booking.zipcode}</td>
                <td className="p-3">{booking.country}</td>
                <td className="p-3">{booking.phone}</td>
                <td className="p-3">{booking.apartment}</td>
                {/* <td className="p-3">{booking.whoBooked}</td> */}
                <td className="p-3">{booking.checkin}</td>
                <td className="p-3">{booking.checkout}</td>
                <td className="p-3">{booking.guests}</td>
                <td className="p-3 relative">
                  <button onClick={() => toggleDropdown(index)}>
                    <FaEllipsisV />
                  </button>
                  {dropdownOpen === index && (
                    <div className="absolute right-0 mt-2 w-28 bg-white border rounded shadow z-10">
                      <button className="block w-full text-left px-4 py-2 text-green-600 hover:bg-gray-100">
                        Approve
                      </button>
                      <button className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100">
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
