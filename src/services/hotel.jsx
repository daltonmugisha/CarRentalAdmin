import { useState } from "react";
import { FaPhoneAlt, FaTimes } from "react-icons/fa";

const travelServices = [
  {
    title: "Hotel Reservations",
    subtitle: "Book top-rated hotels tailored to your needs.",
    description: "We provide a selection of the finest hotels, ensuring comfort and luxury during your stay in Rwanda.",
    image: "../assets/images/Hotel-Reservations.jpg"
  },
  {
    title: "Airport Transfers & Private Transportation",
    subtitle: "Comfortable and reliable car services.",
    description: "Enjoy seamless airport transfers and private rides with professional chauffeurs, ensuring a stress-free journey.",
    image: "../assets/images/rentals.jpg"
  },
  {
    title: "Personalized Tour Guides",
    subtitle: "Explore Rwanda’s best destinations with expert guides.",
    description: "Discover Rwanda’s breathtaking landscapes, cultural heritage, and wildlife with knowledgeable local guides.",
    image: "../assets/images/tour.jpg"
  },
  {
    title: "Luxury & VIP Elite Services",
    subtitle: "Exclusive travel arrangements and customized experiences.",
    description: "Experience elite Elite services, from luxury dining to exclusive event access, ensuring a premium travel experience.",
    image: "../assets/images/vip.png"
  }
];

export default function HotelHospitality() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  
  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
          Hotel & Hospitality
        </h1>
        <p className="text-lg text-gray-700 inline-block px-4 py-2 rounded-md">
          We provide premium travel services for tourists, business travelers, and VIP guests in Rwanda.
        </p>
      </div>
      <div className="space-y-10">
        {travelServices.map((service, index) => (
          <div 
            key={index} 
            className={`flex flex-col md:flex-row items-center bg-white shadow-lg rounded-lg overflow-hidden ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
          >
            <img src={service.image} alt={service.title} className="w-full md:w-1/2 h-64 object-cover" />
            <div className="p-6 md:w-1/2">
              <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">{service.title}</h2>
              <p className="text-gray-700 mt-2 font-medium">{service.subtitle}</p>
              <p className="text-gray-600 mt-4">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-gradient-to-r from-[#57007B] to-[#F76680] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-80 transition flex items-center justify-center gap-2"
          >
            <FaPhoneAlt /> Need seamless travel arrangements? Contact us now!
          </button>
          <a
            href="https://wa.me/YOUR_WHATSAPP_NUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-[#139320] shadow-md hover:opacity-80 transition flex items-center justify-center border border-gray-300"
          >
            <img src="../assets/images/white.png" alt="WhatsApp" className="h-6 w-6 mr-2" /> 
            Quick Contact
          </a>
        </div>
      </div>

      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
            <button onClick={() => setIsPopupOpen(false)} className="absolute top-2 right-2 text-gray-700 hover:text-gray-900">
              <FaTimes className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">Travel & Hospitality</h2>
            <p className="text-xl">Fill out this form, and we will reach out to you in no time</p>
            <input type="text" placeholder="Full Names" className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 mb-3" />
            <input type="email" placeholder="Email" className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 mb-3" />
            <input type="text" placeholder="Contact Number" className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 mb-3" />
            <div className="flex justify-end space-x-2">
              <button onClick={() => setIsPopupOpen(false)} className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500">Cancel</button>
              <button className="px-4 py-2 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white rounded-md hover:opacity-80">Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
