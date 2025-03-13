import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-8 py-3 rounded-md shadow-md shadow-[#0000001A] bg-white relative">
      {/* Left Section - Logo */}
      <div className="flex items-center space-x-2">
        <img src="/logo.png" alt="Logo" className="w-10 h-10" />
        <span className="font-semibold text-black">Bonet Concierge Services</span>
      </div>

      {/* Middle Section - Menu (Hidden on Mobile) */}
      <div className="hidden md:flex space-x-6 text-black text-sm font-medium">
        <a href="#" className="hover:text-purple-500">Home</a>
        <a href="#" className="hover:text-purple-500">About us</a>
        <a href="#" className="hover:text-purple-500">Services</a>
        <a href="#" className="hover:text-purple-500">Book Now</a>
        <a href="#" className="hover:text-purple-500">Pricing</a>
      </div>

      {/* Right Section - Buttons (Hidden on Mobile) */}
      <div className="hidden md:flex space-x-4">
        <button className="px-4 py-2 rounded-md text-white bg-gradient-to-r from-[#6675F7] to-[#57007B]">
          Contact us
        </button>
      </div>

      {/* Mobile Menu Button (Only Visible on Small Screens) */}
      <button className="md:hidden text-black text-2xl" onClick={() => setIsOpen(true)}>
        <FiMenu />
      </button>

      {/* Mobile Side Menu (Now from Right) */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Close Button */}
        <div className="flex justify-start p-4">
          <button className="text-black text-2xl" onClick={() => setIsOpen(false)}>
            <FiX />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col space-y-6 text-black text-lg font-medium p-6">
          <a href="#" className="hover:text-purple-500" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#" className="hover:text-purple-500" onClick={() => setIsOpen(false)}>About us</a>
          <a href="#" className="hover:text-purple-500" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#" className="hover:text-purple-500" onClick={() => setIsOpen(false)}>Book Now</a>
          <a href="#" className="hover:text-purple-500" onClick={() => setIsOpen(false)}>Pricing</a>
          <button className="px-4 py-2 rounded-md text-white bg-gradient-to-r from-[#6675F7] to-[#57007B] w-full" onClick={() => setIsOpen(false)}>
            Contact us
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
