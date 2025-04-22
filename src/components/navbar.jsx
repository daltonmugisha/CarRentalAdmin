import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { HiChevronRight,} from "react-icons/hi";
import {FaHotel,FaBriefcase,FaHandshake,FaUsers,FaBuilding,FaChartLine,FaHome,FaTaxi,FaUserTie,} from "react-icons/fa";
import { FaRegIdBadge,FaCertificate,FaClipboardCheck,FaSearchDollar,FaRocket} from "react-icons/fa";
import {FaHandHoldingUsd,FaCogs,FaClipboardList} from "react-icons/fa"
import { FaQuestionCircle } from "react-icons/fa";
import {FaRegFileAlt,FaChalkboardTeacher,FaMoneyCheckAlt,FaUserCog          
} from "react-icons/fa"
import ChatBot from "./bot";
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
    <span className="font-bold bg-[#188bff] bg-clip-text text-transparent text-lg font-boogaloo">
      {displayedText}
    </span>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [language, setLanguage] = useState("en");
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [activeMenuGroup, setActiveMenuGroup] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
    const handleOpenModal = () => {
      setIsModalOpen(true); // Opens the modal
    };
  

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
      ? "bg-[#188bff] bg-clip-text text-transparent font-bold font-raleway"
      : "text-black group hover:bg-[#62b1ff] hover:bg-clip-text hover:text-transparent font-raleway";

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
    <div className="absolute left-0 w-64 bg-white border border-gray-500 shadow-lg rounded-md z-50">
      
      {/* Travel & Hospitality */}
      <div className="relative group/travel">
  <div className="flex justify-between items-center px-4 py-2 text-gray-700 hover:bg-gray-100 group-hover/travel:bg-gray-100 cursor-pointer">
    <span className="flex items-center">
      <FaHotel className="mr-2 text-blue-400 w-5 h-5" color="#62b1ff" />
      <Link to="/travel">Travel & Hospitality"
      </Link>
    </span>
    <HiChevronRight className="w-4 h-4 text-blue-400" />
  </div>

        {/* Submenu for Travel */}
        <div className="absolute top-0 left-full ml-px hidden group-hover/travel:block bg-white border border-gray-400 shadow-lg rounded-md w-56 z-50">
          <Link to="/travel/hotels" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
            <FaHome className="mr-2 text-blue-400" /> Hotels
          </Link>
          <Link to="/travel/apartments" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
            <FaBuilding className="mr-2 text-blue-400" /> Apartments
          </Link>
          <Link to="/travel/transport" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
            <FaTaxi className="mr-2 text-blue-400" /> Transport
          </Link>
        </div>
      </div>

      {/* Investment & Business Setup */}
      <div className="relative group/invest">
      <div className="flex justify-between items-center px-4 py-2 text-gray-700 hover:bg-gray-100 group-hover/invest:bg-gray-100 cursor-pointer">
          <span className="flex items-center">
            <FaBriefcase className="mr-2 text-blue-400 w-5 h-5" color="#62b1ff" />
            <Link to="/investment">Investment & Business Setup</Link>
          </span>
          <HiChevronRight className="w-4 h-4 text-blue-400" />
        </div>
        {/* Submenu for Investment */}
<div className="absolute top-0 left-full ml-px hidden group-hover/invest:block bg-white border border-gray-400 shadow-lg rounded-md w-80 z-50">
  <Link to="/investment/company-registration" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaRegIdBadge className="mr-2 text-blue-400" /> Company Registration & Legal Setup
  </Link>
  <Link to="/investment/business-permits" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaCertificate className="mr-2 text-blue-400" /> Investment Certificate Application
  </Link>
  <Link to="/investment/business-permits" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaClipboardCheck className="mr-2 text-blue-400" /> Business Permits & Licensing
  </Link>
  <Link to="/investment/market-research" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaSearchDollar className="mr-2 text-blue-400" /> Market Research & Feasibility Analysis
  </Link>
  <Link to="/investment/operational-setup" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaRocket className="mr-2 text-blue-400" /> Operational Setup & Launch Support
  </Link>
</div>

      </div>

      {/* Business Consulting */}
      <div className="relative group/consulting">
      <div className="flex justify-between items-center px-4 py-2 text-gray-700 hover:bg-gray-100 group-hover/consulting:bg-gray-100 cursor-pointer">
          <span className="flex items-center">
            <FaHandshake className="mr-2 text-blue-400 w-5 h-5" color="#62b1ff" />
            <Link to="/consulting">Business Consulting</Link>
          </span>
          <HiChevronRight className="w-4 h-4 text-blue-400" />
        </div>
        {/* Submenu for Consulting */}
        <div className="absolute top-0 left-full ml-px hidden group-hover/consulting:block bg-white border border-gray-400 shadow-lg rounded-md w-81 z-50">
  <Link to="/consulting" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaChartLine className="mr-2 text-blue-400" /> Business Planning & Strategy
  </Link>
  <Link to="/consulting" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaHandHoldingUsd className="mr-2 text-blue-400" /> Financial Advisory & Audit Support
  </Link>
  <Link to="/consulting" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaCogs className="mr-2 text-blue-400" /> Process Optimization & Risk Management
  </Link>
  <Link to="/consulting" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaClipboardList className="mr-2 text-blue-400" /> Project & Compliance Auditing
  </Link>
</div>
      </div>

      {/* HR & Admin Support */}
      <div className="relative group/hr">
      <div className="flex justify-between items-center px-4 py-2 text-gray-700 hover:bg-gray-100 group-hover/hr:bg-gray-100 cursor-pointer">
          <span className="flex items-center">
            <FaUsers className="mr-2 text-blue-400 w-5 h-5" color="#62b1ff" />
            <Link to="/hr-support">HR & Admin Support</Link>
          </span>
          <HiChevronRight className="w-4 h-4 text-blue-400" />
        </div>
        {/* Submenu for HR */}
        <div className="absolute top-0 left-full ml-px hidden group-hover/hr:block bg-white border border-gray-400 shadow-lg rounded-md w-70 z-50">
  <Link to="/hr/recruitment" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaUserTie className="mr-2 text-blue-400" /> Recruitment & Talent Acquisition
  </Link>
  <Link to="/hr/payroll" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaRegFileAlt className="mr-2 text-blue-400" /> HR Policy Development
  </Link>
  <Link to="/hr/training" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaChalkboardTeacher className="mr-2 text-blue-400" /> Employee Training & Development
  </Link>
  <Link to="/hr/payroll" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaMoneyCheckAlt className="mr-2 text-blue-400" /> Payroll & Compensation
  </Link>
  <Link to="/hr/admin-support" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
    <FaUserCog className="mr-2 text-blue-400" /> Administrative Support
  </Link>
</div>
      </div>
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
              onClick={() => setDesktopDropdownOpen(!desktopDropdownOpen)}
              className="flex ml-13 items-center space-x-2 px-4 py-2 text-gray-700 font-bold text-[12px] rounded-md border border-[#188bff]"
            >
              <img
                src={language === "en" ? "../assets/images/usa.png" : "../assets/images/fench.png"}
                alt="Flag"
                className="w-5 h-5 max-w-5 max-h-5 object-contain"
              />
              <span>{language === "en" ? "English" : "Français"}</span>
            </button>
            {desktopDropdownOpen && (
              <div style={{borderRadius:'5px'}} className="absolute left-10 mt-2 w-32 bg-white border border-[#188bff] shadow-lg text-[12px] text-gray-700">
                <button onClick={() => {setLanguage("en");setDesktopDropdownOpen(false); }} className="flex w-full items-center px-3 py-2 hover:bg-gray-200">
                  <img src="../assets/images/usa.png" alt="US Flag" className="w-5 h-5 max-w-5 max-h-5 object-contain mr-2" />
                  English
                </button>
                <button onClick={() => {setLanguage("fr");setDesktopDropdownOpen(false); }} className="flex w-full items-center px-3 py-2 hover:bg-gray-200">
                  <img src="../assets/images/fench.png" alt="French Flag" className="w-5 h-5 max-w-5 max-h-5 object-contain mr-2" />
                  Français
                </button>
              </div>
            )}
          </div>
          <Link to="/contact">
            <button className="px-4 py-2 font-bold rounded-md text-white bg-[#188bff]">
              Contact us
            </button>
          </Link>
          <div className="-mt-7 mr-3"><ChatBot/></div>
 
        </div>
        <button className="md:hidden text-blue-500 text-2xl" onClick={() => setIsOpen(true)} aria-label="Open menu">
          <FiMenu />
        </button>
      </div>

      <div className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex justify-start p-4">
          <button className="text-blue-500 text-2xl relative z-50" onClick={() => setIsOpen(false)} aria-label="Close menu">
            <FiX />
          </button>
          <div className="relative ml-11">
             <button
              onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
              className="flex ml-13 items-center space-x-2 px-4 py-2 text-gray-700 font-bold text-[12px] rounded-md border border-gray-300"
             >
              <img
                src={language === "en" ? "../assets/images/usa.png" : "../assets/images/fench.png"}
                alt="Flag"
                className="w-5 h-5 max-w-5 max-h-5 object-contain"
              />
              <span>{language === "en" ? "English" : "Français"}</span>
             </button>
             {mobileDropdownOpen && (
              <div style={{borderRadius:'5px'}} className="absolute right-0 mt-2 w-32 bg-white border border-gray-300 shadow-lg text-[12px] text-gray-700">
                <button onClick={() => {changeLanguage("en");setLanguage("en");setMobileDropdownOpen(false);}} className="flex w-full items-center px-3 py-2 hover:bg-gray-200">
                  <img src="../assets/images/usa.png" alt="US Flag" className="w-5 h-5 max-w-5 max-h-5 object-contain mr-2" />
                  English
                </button>
                <button onClick={() => {changeLanguage("fr");setLanguage("fr");setMobileDropdownOpen(false);}} className="flex w-full items-center px-3 py-2 hover:bg-gray-200">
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
  onMouseLeave={() => {
    setServicesDropdownOpen(false);
    setActiveMenuGroup(null); // Close submenu on mouse leave
  }}
>
<Link to="/services" className={getActiveClass("/services")}>
    Services
  </Link>

  {servicesDropdownOpen && (
    <div className="absolute z-50 flex">
      {[
        
        
        
        
      ].map((item) => (
        <div key={item.title} className="group">
          {/* ✅ Parent Link */}
          <Link
            to={item.to}
            className="flex justify-between items-center p-2 hover:bg-gray-100"
          >
            <div className="flex items-center">
              {item.icon}
              <span className="ml-2 font-medium text-gray-800">{item.title}</span>
            </div>
            {item.chevron}
          </Link>

          {/* ✅ Submenu */}
          <div className="pl-6">
            {item.submenu.map((subItem) => (
              <Link
                key={subItem.label}
                to={subItem.to}
                className="flex items-center p-2 text-sm hover:bg-gray-50"
              >
                {subItem.icon}
                <span className="ml-2">{subItem.label}</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )}
</div>

          <Link to="/bookNow" className={getActiveClass("/bookNow")} onClick={() => setIsOpen(false)}>Book Now</Link>
          {/* <Link to="/document" className={getActiveClass("/document")} onClick={() => setIsOpen(false)}>Document</Link> */}
          <Link to="/contact">
            <button className="px-4 py-2 rounded-md text-white bg-[#188bff] w-full" onClick={() => setIsOpen(false)} aria-label="Contact us">
              Contact us
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
