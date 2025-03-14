import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // Get the current route

  // Function to determine active link styles
  const getActiveClass = (path) =>
    location.pathname === path
      ? "bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent font-semibold"
      : "text-black hover:text-purple-500";

  return (
    <nav className="flex items-center justify-between px-8 py-3 rounded-md shadow-md shadow-[#0000001A] bg-white relative">
      {/* Left Section - Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="/assets/images/logo.png" // Adjust path if needed
          alt="Logo"
          className="w-10 h-10"
        />
        <span className="font-semibold text-black">Bonet Concierge Services</span>
      </div>

      {/* Middle Section - Menu (Hidden on Mobile) */}
      <div className="hidden md:flex space-x-6 text-sm font-medium">
        <Link to="/" className={getActiveClass("/")}>Home</Link>
        <Link to="/about-us" className={getActiveClass("/about-us")}>About us</Link>
        <Link to="/services" className={getActiveClass("/services")}>Services</Link>
        <Link to="/bookNow" className={getActiveClass("/bookNow")}>Book Now</Link>
        <Link to="/pricing" className={getActiveClass("/pricing")}>Pricing</Link>
      </div>

      {/* Right Section - Buttons (Hidden on Mobile) */}
      <div className="hidden md:flex space-x-4">
        <Link to="/contact">
          <button className="px-4 py-2 rounded-md text-white bg-gradient-to-r from-[#6675F7] to-[#57007B]">
            Contact us
          </button>
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-black text-2xl"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
      >
        <FiMenu />
      </button>

      {/* Mobile Side Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Close Button */}
        <div className="flex justify-start p-4">
          <button
            className="text-black text-2xl"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          >
            <FiX />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col space-y-6 text-lg font-medium p-6">
          <Link to="/" className={getActiveClass("/")} onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about-us" className={getActiveClass("/about-us")} onClick={() => setIsOpen(false)}>About us</Link>
          <Link to="/services" className={getActiveClass("/services")} onClick={() => setIsOpen(false)}>Services</Link>
          <Link to="/bookNow" className={getActiveClass("/bookNow")} onClick={() => setIsOpen(false)}>Book Now</Link>
          <Link to="/pricing" className={getActiveClass("/pricing")} onClick={() => setIsOpen(false)}>Pricing</Link>
          <Link to="/contact">
            <button
              className="px-4 py-2 rounded-md text-white bg-gradient-to-r from-[#6675F7] to-[#57007B] w-full"
              onClick={() => setIsOpen(false)}
              aria-label="Contact us"
            >
              Contact us
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
