import React, { useState ,useEffect} from "react";
import {useLocation} from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { useTranslation } from "react-i18next";

import HotelCard from "./hotelcard";
import HotelMore from "./hotelmore";
import ApartmentCard from "./apartments/apartmentcard";
import ApartmentMore from "./apartments/apartmentmore";
import TransportCard from "./transport/transportcard";
import TransportMore from "./transport/transportmore";
import TourTypeSelector from "../tour/tourcard";
import TransportForm from "../tour/tourtransportform";


const ContainerWithButtons = () => {
  const { t } = useTranslation();

  const [activeComponent, setActiveComponent] = useState("hotel");
  const [bookedHotel, setBookedHotel] = useState(null);
  const [bookedApartment, setBookedApartment] = useState(null);
  const [bookedTransport, setBookedTransport] = useState(null);
  const [tourData, setTourData] = useState(null);
  // const [customData, setCustomData] = useState(null);
  const [showDetailsMobile, setShowDetailsMobile] = useState(false);

  const handleClick = (component) => {
    setActiveComponent(component);
    setBookedHotel(null);
    setBookedApartment(null);
    setBookedTransport(null);
    setTourData(null);
    setShowDetailsMobile(false);
  };

  const bookHotel = (hotel) => {
    setBookedHotel(hotel);
    if (window.innerWidth < 768) {
      setShowDetailsMobile(true);
    }
  };
  const location = useLocation();

useEffect(() => {
  const hash = location.hash;

  if (hash === "#tourism") {
    setActiveComponent("tourism");

    setTimeout(() => {
      const elem = document.getElementById("tourism");
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    }, 300); 
  }
}, [location]);


  const bookApartment = (apartment) => {
    setBookedApartment(apartment);
    if (window.innerWidth < 768) {
      setShowDetailsMobile(true);
    }
  };

  const bookTransport = (transport) => {
    setBookedTransport(transport);
    if (window.innerWidth < 768) {
      setShowDetailsMobile(true);
    }
  };

  const handleTourSubmit = (data) => {
    setTourData(data);
    console.log("Tour Data Received:", data);
  };

  // const handleCustomSubmit = (data) => {
  //   setCustomData(data); 
  //   console.log("Custom Data Received:", data);
  // };

  const goBackFromMobileDetail = () => {
    setShowDetailsMobile(false);
  };

  // List of keys for menu buttons
  const menuKeys = ["hotel", "apartments", "transport", "tourism"];

  return (
    <div className="flex flex-col sm:flex-row ">
  {/* Left section (List view) */}
  {!showDetailsMobile && (
    <div className="flex-1 p-4 sm:p-6 overflow-y-auto bg-gray-50">
      {/* Buttons */}
      <div className="mb-4 flex flex-wrap gap-3">
        {["hotel", "apartments", "transport", "tourism",].map((type) => (
          <button
            key={type}
            style={{ borderRadius: "10px" }}
            className={`px-4 py-2 text-sm font-bold transition-all ${
              activeComponent === type
                ? "bg-[#188bff] text-white"
                : "bg-gray-300 text-gray-700"
            }`}
            onClick={() => handleClick(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="flex items-center border border-gray-300 rounded-lg p-2 bg-white shadow-sm mb-6">
        <FaSearch className="text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search anything"
          className="w-full outline-none bg-transparent text-gray-700"
        />
      </div>

      {/* Cards Section */}
      <div className="space-y-6">
        {activeComponent === "hotel" && <HotelCard bookHotel={bookHotel} />}
        {activeComponent === "apartments" && <ApartmentCard bookApartment={bookApartment} />}
        {activeComponent === "transport" && <TransportCard bookTransport={bookTransport} />}
        {activeComponent === "tourism" && <TourTypeSelector onTourSubmit={handleTourSubmit} />}
        {/* {activeComponent === "Custom" && <CustomCard onCustomSubmit={handleCustomSubmit} />} */}
      </div>
    </div>
  )}

  {/* Right section (Details view) */}
  {(bookedHotel || bookedApartment || bookedTransport || tourData) && (
    <div className="flex-1 p-4  bg-white">
      {activeComponent === "hotel" && bookedHotel && (
        <HotelMore bookedHotel={bookedHotel} goBack={goBackFromMobileDetail} />
      )}
      {activeComponent === "apartments" && bookedApartment && (
        <ApartmentMore bookedApartment={bookedApartment} goBack={goBackFromMobileDetail} />
      )}
      {activeComponent === "transport" && bookedTransport && (
        <TransportMore bookedTransport={bookedTransport} goBack={goBackFromMobileDetail} />
      )}
      
      <div id="tourism">
  {activeComponent === "tourism" && tourData && (
        <TourMore tourData={tourData} goBack={() => setTourData(null)} />
      )}
</div>

      {/* {activeComponent === "custom" && customData && (
        // <TourMore customData={customData} goBack={() => setCustomData(null)} />
      )} */}
    </div>
  )}
</div>

  );
};

export default ContainerWithButtons;