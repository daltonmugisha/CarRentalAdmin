import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useTranslation } from "react-i18next";

import HotelCard from "./hotelcard";
import HotelMore from "./hotelmore";
import ApartmentCard from "./apartments/apartmentcard";
import ApartmentMore from "./apartments/apartmentmore";
import TransportCard from "./transport/transportcard";
import TransportMore from "./transport/transportmore";
import TourTypeSelector from "../tour/tourcard";
import TourMore from "../tour/tourmore";

const ContainerWithButtons = () => {
  const { t } = useTranslation();

  const [activeComponent, setActiveComponent] = useState("hotel");
  const [bookedHotel, setBookedHotel] = useState(null);
  const [bookedApartment, setBookedApartment] = useState(null);
  const [bookedTransport, setBookedTransport] = useState(null);
  const [tourData, setTourData] = useState(null);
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
    if (window.innerWidth < 768) setShowDetailsMobile(true);
  };

  const bookApartment = (apartment) => {
    setBookedApartment(apartment);
    if (window.innerWidth < 768) setShowDetailsMobile(true);
  };

  const bookTransport = (transport) => {
    setBookedTransport(transport);
    if (window.innerWidth < 768) setShowDetailsMobile(true);
  };

  const handleTourSubmit = (data) => {
    setTourData(data);
    console.log("Tour Data Received:", data);
  };

  const goBackFromMobileDetail = () => {
    setShowDetailsMobile(false);
  };

  // List of keys for menu buttons
  const menuKeys = ["hotel", "apartments", "transport", "tour"];

  return (
    <div className="flex flex-col sm:flex-row">
      {/* Left section (List view) */}
      {!showDetailsMobile && (
        <div className="relative p-6 mt-5 ml-5 max-w-full sm:max-w-[700px] sm:max-h-[500px] border-r border-gray-700 flex-grow overflow-y-auto">
          {/* Buttons */}
          <div className="absolute top-0 left-0 space-x-4 sm:space-x-6">
            {menuKeys.map((key) => (
              <button
                key={key}
                style={{ borderRadius: "10px" }}
                className={`px-4 sm:px-6 py-2 rounded text-center font-bold transition-all ${
                  activeComponent === key
                    ? "bg-[#188bff] text-white"
                    : "bg-gray-300 text-gray-700"
                }`}
                onClick={() => handleClick(key)}
              >
                {t(`booking.${key}`)}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="mt-16 -ml-6 flex items-center border border-gray-700 shadow-md rounded-lg p-2 w-full sm:w-[600px] bg-white">
            <FaSearch className="text-gray-300 mr-3" />
            <input
              type="text"
              placeholder={t("booking.search")}
              className="w-full text-gray-700 outline-none bg-transparent"
            />
          </div>

          {/* Cards Section */}
          <div className="mt-10 -ml-5 space-y-6 w-full">
            {activeComponent === "hotel" && <HotelCard bookHotel={bookHotel} />}
            {activeComponent === "apartments" && (
              <ApartmentCard bookApartment={bookApartment} />
            )}
            {activeComponent === "transport" && (
              <TransportCard bookTransport={bookTransport} />
            )}
            {activeComponent === "tour" && (
              <TourTypeSelector onTourSubmit={handleTourSubmit} />
            )}
          </div>
        </div>
      )}

      {/* Right Section (Details view) */}
      {(bookedHotel || bookedApartment || bookedTransport || tourData) && (
        <div className="bg-white p-4 mb-5 sm:mt-15 ml-0 rounded w-full sm:w-[600px] max-h-[500px] overflow-y-auto">
          {activeComponent === "hotel" && bookedHotel && (
            <HotelMore bookedHotel={bookedHotel} goBack={goBackFromMobileDetail} />
          )}
          {activeComponent === "apartments" && bookedApartment && (
            <ApartmentMore
              bookedApartment={bookedApartment}
              goBack={goBackFromMobileDetail}
            />
          )}
          {activeComponent === "transport" && bookedTransport && (
            <TransportMore
              bookedTransport={bookedTransport}
              goBack={goBackFromMobileDetail}
            />
          )}
          {activeComponent === "tour" && tourData && (
            <TourMore tourData={tourData} goBack={() => setTourData(null)} />
          )}
        </div>
      )}
    </div>
  );
};

export default ContainerWithButtons;
