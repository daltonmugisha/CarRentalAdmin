import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';

const UserDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Toggle dropdown
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Navigate to admin login
  const handleLoginClick = () => {
    navigate('/loginform'); // change this to your route
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* User Icon */}
      <button
        onClick={toggleDropdown}
        className="text-3xl text-blue-400 hover:text-blue-500 focus:outline-none"
      >
        <FaUserCircle/>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white border border-blue-200 rounded-md shadow-lg  z-50">
          <div onClick={handleLoginClick}
          className="block px-4 py-2 text-sm text-blue-500 hover:text-white hover:bg-blue-300 font-bold rounded-md cursor-pointer transition duration-200"
          >
         Login as Admin
        </div>
        </div>
      )}
    </div>
  );
};

export default UserDropdown;
