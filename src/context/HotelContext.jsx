import { createContext, useState, useContext } from "react";

const HotelContext = createContext();

export const HotelProvider = ({ children }) => {
  const [selectedHotel, setSelectedHotel] = useState(null);

  // Function to select a hotel from a given list
  const selectHotel = (hotel) => {
    if (hotel && hotel.link) {
      setSelectedHotel(hotel); // Store full hotel object including the link
    } else {
      console.warn("Invalid hotel selected:", hotel);
    }
  };

  return (
    <HotelContext.Provider value={{ selectedHotel, setSelectedHotel, selectHotel }}>
      {children}
    </HotelContext.Provider>
  );
};

export const useHotel = () => useContext(HotelContext);
