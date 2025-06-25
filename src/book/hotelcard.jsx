import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const HotelCard = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    guests: 1,
    checkinDate: '',
    checkoutDate: '',
    number_room:''
  });

  const fetchHotels = async () => {
    try {
      const response = await axios.get("https://switchiify.net.rw/bonetProject/backend/public/hotels");
      setHotels(response.data.hotels);
      // console.log(response.data.hotels);
    } catch (err) {
      setError('Failed to fetch hotels');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleBookNow = (hotel) => {
    setSelectedHotel(hotel);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedHotel(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      guests: 1,
      checkinDate: '',
      checkoutDate: '',
      number_room:''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      hotel: selectedHotel.hotel_name || selectedHotel.hotel,
      names: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      guest: formData.guests,
      checkin: formData.checkinDate,
      checkout: formData.checkoutDate,
      number_room: formData.number_room
    };

    try {
      console.log(payload);
      const response= await axios.post('https://switchiify.net.rw/bonetProject/backend/public/hotelBooking', payload);

      console.log(response)
      toast.success('Booking submitted successfully!');
      closeModal();
    } catch (error) {
      console.error(error);
      toast.error('Booking submission failed!');
    }
  };

  if (loading) return <p className="text-center mt-5">Loading hotels...</p>;
  if (error) return <p className="text-center mt-5 text-red-500">{error}</p>;

  return (
    <div className="px-4 w-full grid grid-cols-2 sm:grid-cols-2 gap-6">
      {hotels.map((hotel, index) => (
        <div key={index} className="bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden">
          <div className="flex flex-col sm:flex-row">
            <img
              src={hotel.image_url}
              alt={hotel.hotel_name}
              className="w-full sm:w-1/3 p-5 rounded-lg object-cover h-48 sm:h-auto"
            />
            <div className="w-full sm:w-1/2 px-4 text-center sm:text-left">
              <h2 className="text-xl p-2 font-semibold bg-[#188bff] bg-clip-text text-transparent">
                {hotel.hotel_name}
              </h2>
              <p className="text-gray-600 p-2 text-sm">
                Located {hotel.distance_to_center} km from city center.{' '}
                {hotel.is_free_cancellable ? 'Free cancellation available.' : ''}
              </p>
            </div>
            <div className="w-full sm:w-1/3 p-4 sm:text-right">
              <span className="block text-gray-700 text-sm">{hotel.address}</span>
              <span className="block text-gray-700 text-sm font-bold">
                {hotel.price} {hotel.currency}
              </span>
              <button
                className="mt-3 w-[120px] px-4 py-2 bg-[#188bff] text-white font-semibold rounded-lg"
                onClick={() => handleBookNow(hotel)}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Booking Modal (Styled Like HotelBooking Modals) */}
      {showModal && selectedHotel && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl">
            <h3 className="text-xl font-semibold text-blue-600 mb-4">
              Booking for {selectedHotel.hotel_name}
            </h3>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  className="mt-1 w-full p-3 border border-gray-300 rounded-md text-[#000]"
                  placeholder="Name"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="mt-1 w-full p-3 border border-gray-300 rounded-md text-[#000]"
                  placeholder="Email"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="mt-1 w-full p-3 border border-gray-300 rounded-md text-[#000]"
                  placeholder="Phone"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Guests</label>
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleInputChange}
                  required
                  className="mt-1 w-full p-3 border border-gray-300 rounded-md text-[#000]"
                  placeholder='Guests'
                />
              </div>


              <div>
                <label className="text-sm font-semibold text-gray-700">Number of Rooms</label>
                <input
                  type="number"
                  name="number_room"
                  value={formData.number_room}
                  onChange={handleInputChange}
                  required
                  className="mt-1 w-full p-3 border border-gray-300 rounded-md text-[#000]"
                  placeholder='Number of Rooms'
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Check-in Date</label>
                <input
                  type="date"
                  name="checkinDate"
                  value={formData.checkinDate}
                  onChange={handleInputChange}
                  required
                  className="mt-1 w-full p-3 border border-gray-300 rounded-md text-[#000]"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Check-out Date</label>
                <input
                  type="date"
                  name="checkoutDate"
                  value={formData.checkoutDate}
                  onChange={handleInputChange}
                  required
                  className="mt-1 w-full p-3 border border-gray-300 rounded-md text-[#000]"
                />
              </div>

              <div className="md:col-span-2 flex justify-end mt-4 gap-3">
                <button
                  type="submit"
                  className="bg-[#188bff] text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-600"
                >
                  Submit Booking
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md font-semibold hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default HotelCard;
