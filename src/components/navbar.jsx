import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-in-out", once: true });

    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getActiveClass = (path) =>
    location.pathname === path
      ? "bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent font-bold font-raleway"
      : "text-black group hover:bg-gradient-to-r hover:from-[#57007B] hover:to-[#F76680] hover:bg-clip-text hover:text-transparent font-raleway";

  return (
    <nav
      className={`fixed top-0 left-0 w-full bg-white px-8 py-3 transition-all duration-500 z-50 ${
        isScrolled ? "shadow-lg" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        {/* Left Section - Logo */}
        <div className="flex items-center space-x-2">
          <img src="/assets/images/logo.png" alt="Logo" className="w-13 h-11" />
          <span className="font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent text-lg font-boogaloo">
            Bonet Concierge Services
          </span>
        </div>

        {/* Middle Section - Menu (Hidden on Mobile) */}
        <div className="hidden md:flex space-x-6 text-sm font-medium">
          <Link to="/" className={getActiveClass("/")}>Home</Link>
          <Link to="/about-us" className={getActiveClass("/about-us")}>
            About us
          </Link>
          <Link to="/services" className={getActiveClass("/services")}>
            Services
          </Link>
          <Link to="/bookNow" className={getActiveClass("/bookNow")}>
            Book Now
          </Link>
          <Link to="/pricing" className={getActiveClass("/pricing")}>
            Pricing
          </Link>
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
      </div>

      {/* Mobile Side Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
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
        <div className="flex flex-col space-y-6 text-lg font-medium p-6 font-raleway">
          <Link to="/" className={getActiveClass("/")} onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link to="/about-us" className={getActiveClass("/about-us")} onClick={() => setIsOpen(false)}>
            About us
          </Link>
          <Link to="/services" className={getActiveClass("/services")} onClick={() => setIsOpen(false)}>
            Services
          </Link>
          <Link to="/bookNow" className={getActiveClass("/bookNow")} onClick={() => setIsOpen(false)}>
            Book Now
          </Link>
          <Link to="/pricing" className={getActiveClass("/pricing")} onClick={() => setIsOpen(false)}>
            Pricing
          </Link>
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
