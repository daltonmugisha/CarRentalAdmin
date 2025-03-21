import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";
import { useHotel } from "../context/HotelContext"; // Import the context
import Places from "./bookingdata"; // Importing the Places component

const FirstBook = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const { setSelectedHotel } = useHotel(); // Get setter from context
  const navigate = useNavigate(); // Hook for navigation

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term.trim() === "") {
      setSearchResults(null);
      return;
    }

    const foundPlace = Places.find((place) =>
      place.name.toLowerCase().includes(term.toLowerCase())
    );

    setSearchResults(foundPlace || "not_found");
  };

  const handleBookNow = () => {
    if (searchResults && searchResults !== "not_found") {
      setSelectedHotel(searchResults.name); // Store the selected hotel in context
      navigate("/booking-selection", {
        state: {
          hotelName: searchResults.name,
          priceRange: searchResults.priceRange,
          rating: searchResults.rating,
          address: searchResults.address,
          image: searchResults.image,
          description: searchResults.description,
        },
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="w-full flex flex-col items-center justify-center p-6 sm:p-8 bg-white min-h-screen border-b border-gray-200 relative"
    >
      <div className={`w-full  ${expanded ? "flex-col items-start space-x-26" : "flex-col items-center"} relative px-4 sm:px-6 lg:px-12`}>
        
        {/* Left Section: Search Bar & Results */}
        <div className="flex flex-col items-center w-full max-w-md mx-auto sm:ml-0">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent inline-block">
            <span className="text-gray-700">AI-Powered</span> Booking System
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-700 mt-3 max-w-md">
            Search for hotels, restaurants with any specifications you want.
          </p>
          <div className="relative w-full max-w-md mt-4">
            <input
              type="text"
              placeholder="Search for anything"
              value={searchTerm}
              onChange={handleSearch}
              className="w-full p-3 border bg-white rounded-md text-gray-500 text-sm shadow-md focus:ring focus:ring-purple-200"
              style={{ borderImage: "linear-gradient(to right, #57007B, #F76680) 1" }}
            />
            <span className="absolute top-1/2 right-4 transform -translate-y-1/2 text-[#57007B]">
              <FaSearch />
            </span>
          </div>

          {searchResults && searchResults !== "not_found" && (
            <div className="mt-4 w-full max-w-md bg-white p-4 rounded-md shadow-md border border-gray-200 flex flex-col hover:bg-gray-100 transition duration-200">
              <div className="flex items-center justify-between">
                <img
                  src={searchResults.image}
                  alt={searchResults.name}
                  className="w-20 h-20 object-cover rounded-md border"
                />
                <div className="flex-1 px-4">
                  <h3 className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
                    {searchResults.name}
                  </h3>
                  <p className="text-sm text-gray-500">{searchResults.address}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">
                    Price: {searchResults.priceRange}
                  </p>
                  <p className="text-sm text-gray-500">
                    Rating: {searchResults.rating} ⭐
                  </p>
                </div>
              </div>
              <hr className="my-3 border-gray-200" />
              <div className="text-center">
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="text-1xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent"
                >
                  More About This
                </button>
              </div>
            </div>
          )}

          {searchResults === "not_found" && (
            <p className="text-red-500 text-center mt-4">No results found</p>
          )}
        </div>

        {/* Right Section: Expanded Details */}
        {expanded && searchResults && searchResults !== "not_found" && (
  <div className="w-full sm:w-3/4 md:w-1/2 p-4 bg-white rounded-md shadow-md border border-gray-200 flex flex-col items-center space-y-4 mx-auto sm:ml-0 mt-4">
    <h1 className="font-bold text-lg sm:text-1xl -mt-3 text-center bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
      More about
    </h1>
    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full">
      <img
        src={searchResults.image}
        alt={searchResults.name}
        className="w-full sm:w-1/2 h-auto object-cover rounded-md"
      />
      <div className="w-full sm:w-1/2 pl-0 sm:pl-4 text-center sm:text-left">
        <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
          {searchResults.name}
        </h2>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          {searchResults.description}
        </p>
        <p className="text-gray-700 mt-2 font-semibold text-sm sm:text-base">
          Location: {searchResults.address}
        </p>
        <p className="text-gray-700 font-semibold text-sm sm:text-base">
          Price Range: {searchResults.priceRange}
        </p>
        <p className="text-gray-700 font-semibold text-sm sm:text-base">
          Rating: {searchResults.rating} ⭐
        </p>
        <hr className="my-3 border-gray-200" />
        <div className="text-center">
          <button
            onClick={handleBookNow}
            className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent"
          >
            Book now
          </button>
        </div>
      </div>
    </div>
  </div>
)}

      </div>
    </motion.div>
  );
};

export default FirstBook;
