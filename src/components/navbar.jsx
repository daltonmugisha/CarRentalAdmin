import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import { FaHotel, FaBriefcase, FaHandshake, FaUsers } from "react-icons/fa";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

const TypewriterText = ({ text }) => {
  
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[index]);
        setIndex(index + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return (
    <span className="font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent text-lg font-boogaloo">
      {displayedText}
    </span>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [language, setLanguage] = useState("en");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const closeDropdown = () => {
    setServicesDropdownOpen(false);
  };
  const closeLanguageDropdown = () => {
    setDropdownOpen(false);
  };
  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-in-out", once: true });

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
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
        <div className="flex items-center space-x-2">
          <img src="/assets/images/logo.png" alt="Logo" className="w-13 h-11" />
          <TypewriterText text="Bonet Elite Services" />
        </div>

        <div className="hidden md:flex space-x-6 text-sm font-medium">
          <Link to="/" className={getActiveClass("/")}>Home</Link>
          <Link to="/about-us" className={getActiveClass("/about-us")}>
            About us
          </Link>
          <div
           className="relative group"
           onMouseEnter={() => setServicesDropdownOpen(true)}
           onMouseLeave={() => setServicesDropdownOpen(false)}
           >
          <Link to="/services" className={getActiveClass("/services")}>
            Services
          </Link>
          {servicesDropdownOpen && (
          <div className="absolute left-0 w-56 bg-white border border-gray-500 shadow-lg rounded-md">
          <Link to="/travel" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100" onClick={closeDropdown}>
          <FaHotel className="mr-2 w-5 h-5"color="#57007B"/>
          Travel & Hospitality
          </Link>
          <Link to="/investment" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"onClick={closeDropdown}>
          <FaBriefcase className="mr-2 w-5 h-5"color="#57007B"/>
          Investment & Business Setup
          </Link>
          <Link to="/consulting" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"onClick={closeDropdown}>
          <FaHandshake className="mr-2 w-5 h-5"color="#57007B"/>
          Business Consulting
          </Link>
          <Link to="/hr-support" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"onClick={closeDropdown}>
          <FaUsers className="mr-2 w-5 h-5"color="#57007B"/>
          HR & Administrative Support
          </Link>
          </div>
          )}
          </div>
          <Link to="/bookNow" className={getActiveClass("/bookNow")}>
            Book Now
          </Link>
          {/* <Link to="/document" className={getActiveClass("/document")}>
            Document
          </Link> */}
        </div>

        <div className="hidden md:flex space-x-4 items-center">
        <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex ml-13 items-center space-x-2 px-4 py-2 text-gray-700 font-bold text-[12px] rounded-md border border-gray-300"
            >
              <img
                src={language === "en" ? "../assets/images/usa.png" : "../assets/images/fench.png"}
                alt="Flag"
                className="w-5 h-5 max-w-5 max-h-5 object-contain"
              />
              <span>{language === "en" ? "English" : "Français"}</span>
            </button>
            {dropdownOpen && (
              <div style={{borderRadius:'5px'}} className="absolute left-10 mt-2 w-32 bg-white border border-gray-300 shadow-lg text-[12px] text-gray-700">
                <button onClick={() => {setLanguage("en");setDropdownOpen(false); }} className="flex w-full items-center px-3 py-2 hover:bg-gray-200">
                  <img src="../assets/images/usa.png" alt="US Flag" className="w-5 h-5 max-w-5 max-h-5 object-contain mr-2" />
                  English
                </button>
                <button onClick={() => {setLanguage("fr");setDropdownOpen(false); }} className="flex w-full items-center px-3 py-2 hover:bg-gray-200">
                  <img src="../assets/images/fench.png" alt="French Flag" className="w-5 h-5 max-w-5 max-h-5 object-contain mr-2" />
                  Français
                </button>
              </div>
            )}
          </div>
          <Link to="/contact">
            <button className="px-4 py-2 rounded-md text-white bg-gradient-to-r from-[#6675F7] to-[#57007B]">
              Contact us
            </button>
          </Link>
        </div>

        <button className="md:hidden text-black text-2xl" onClick={() => setIsOpen(true)} aria-label="Open menu">
          <FiMenu />
        </button>
      </div>

      <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex justify-start p-4">
          <button className="text-black text-2xl" onClick={() => setIsOpen(false)} aria-label="Close menu">
            <FiX />
          </button>
          <div className="relative ml-11">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex ml-13 items-center space-x-2 px-4 py-2 text-gray-700 font-bold text-[12px] rounded-md border border-gray-300"
            >
              <img
                src={language === "en" ? "../assets/images/usa.png" : "../assets/images/fench.png"}
                alt="Flag"
                className="w-5 h-5 max-w-5 max-h-5 object-contain"
              />
              <span>{language === "en" ? "English" : "Français"}</span>
            </button>
            {dropdownOpen && (
              <div style={{borderRadius:'5px'}} className="absolute right-0 mt-2 w-32 bg-white border border-gray-300 shadow-lg text-[12px] text-gray-700">
                <button onClick={() => setLanguage("en")} className="flex w-full items-center px-3 py-2 hover:bg-gray-200">
                  <img src="../assets/images/usa.png" alt="US Flag" className="w-5 h-5 max-w-5 max-h-5 object-contain mr-2" />
                  English
                </button>
                <button onClick={() => setLanguage("fr")} className="flex w-full items-center px-3 py-2 hover:bg-gray-200">
                  <img src="../assets/images/fench.png" alt="French Flag" className="w-5 h-5 max-w-5 max-h-5 object-contain mr-2" />
                  Français
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col space-y-6 text-lg font-medium p-6 font-raleway">
          <Link to="/" className={getActiveClass("/")} onClick={() => setIsOpen(false)}>Home</Link>

          <Link to="/about-us" className={getActiveClass("/about-us")} onClick={() => setIsOpen(false)}>About us</Link>
          <div
           className="relative group"
           onMouseEnter={() => setServicesDropdownOpen(true)}
           onMouseLeave={() => setServicesDropdownOpen(false)}
           >
          <Link to="/services" className={getActiveClass("/services")}>
            Services
          </Link>
          {servicesDropdownOpen && (
          <div className="absolute left-0 w-56 bg-white border border-gray-500 shadow-lg rounded-md">
          <Link to="/travel" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
          <FaHotel className="mr-2 w-5 h-5"color="#57007B"/>
          Travel & Hospitality
          </Link>
          <Link to="/investment" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
          <FaBriefcase className="mr-2 w-5 h-5"color="#57007B"/>
          Investment & Business Setup
          </Link>
          <Link to="/consulting" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
          <FaHandshake className="mr-2 w-5 h-5"color="#57007B"/>
          Business Consulting
          </Link>
          <Link to="/hr-support" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
          <FaUsers className="mr-2 w-5 h-5"color="#57007B"/>
          HR & Administrative Support
          </Link>
          </div>
          )}
          </div>
          <Link to="/bookNow" className={getActiveClass("/bookNow")} onClick={() => setIsOpen(false)}>Book Now</Link>
          {/* <Link to="/document" className={getActiveClass("/document")} onClick={() => setIsOpen(false)}>Document</Link> */}
          <Link to="/contact">
            <button className="px-4 py-2 rounded-md text-white bg-gradient-to-r from-[#6675F7] to-[#57007B] w-full" onClick={() => setIsOpen(false)} aria-label="Contact us">
              Contact us
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
