// src/components/Message.jsx
import React, { useState } from "react";
import { FaEllipsisV } from "react-icons/fa";

export default function AllNewMessagesList() {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  // Sample data
  const messages = [
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    {fullnames: "John Doe",email: "john@example.com",phone: "+250788123456",whatsapp: "+250788123456",inquiry: "Booking",message: "I would like to book a service.",},
    
  ];

  return (
    <div className="w-full h-full bg-[#e2ebff] mt-4">
    <div className="overflow-x-auto max-h-70 bg-white rounded-lg shadow-md">
      <table className="min-w-full text-sm text-left text-gray-700">
           <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-2">No</th>
              <th className="px-4 py-2">Names</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Phone No</th>
              <th className="px-4 py-2">WhatsApp No</th>
              <th className="px-4 py-2">Inquiry</th>
              <th className="px-4 py-2">Message</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((msg, index) => (
              <tr key={index} className="border-t border-gray-200 hover:bg-gray-50 text-gray-700">
                <td className="px-4 py-2">{index + 1}</td>
                <td className="px-4 py-2">{msg.fullnames}</td>
                <td className="px-4 py-2">{msg.email}</td>
                <td className="px-4 py-2">{msg.phone}</td>
                <td className="px-4 py-2">{msg.whatsapp}</td>
                <td className="px-4 py-2">{msg.inquiry}</td>
                <td className="px-4 py-2">{msg.message}</td>
                <td className="px-4 py-2 relative">
                  <button
                    onClick={() => toggleDropdown(index)}
                    className="text-gray-600 hover:text-gray-900"
                  >
                    <FaEllipsisV />
                  </button>
                  {openDropdown === index && (
                    <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow z-10">
                      <button className="block px-4 py-2 text-sm w-full text-left hover:bg-red-100 text-red-600">
                        Delete
                      </button>
                      <button className="block px-4 py-2 text-sm w-full text-left hover:bg-green-100 text-green-600">
                        Approve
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
