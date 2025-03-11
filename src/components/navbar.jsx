import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-3 rounded-md shadow-md shadow-[#0000001A]">
      {/* Left Section - Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="/logo.png" 
          alt="Logo"
          className="w-10 h-10" 
        />
        <span className="font-semibold text-black">Bonet Concierge Services </span>
      </div>

      {/* Middle Section - Menu */}
      <div className="flex space-x-6 text-black text-sm font-medium">
        <a href="#" className="hover:text-purple-500">Home</a>
        <a href="#" className="hover:text-purple-500">About us</a>
        <a href="#" className="hover:text-purple-500">Services</a>
        <a href="#" className="hover:text-purple-500">Book Now</a>
        <a href="#" className="hover:text-purple-500">Pricing</a>
      </div>

      {/* Right Section - Buttons */}
      <div className="flex space-x-4">
        <button className="px-4 py-2  rounded-md text-white bg-gradient-to-r from-[#6675F7] to-[#57007B]">
          Contact us
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
