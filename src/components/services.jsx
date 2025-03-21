import { useState } from "react";
import { FaHotel, FaBriefcase, FaHandshake, FaUsers } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const GradientIcon = ({ Icon }) => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#57007B" />
        <stop offset="100%" stopColor="#F76680" />
      </linearGradient>
    </defs>
    <Icon stroke="url(#gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const services = [
  { 
    icon: <FaHotel size={24} color="#57007B" />, 
    title: "Travel & Hospitality", 
    description: "We offer comprehensive travel and hospitality services, including hotel booking, airport transfers, car rentals, and guided tours.",
    details: "Whether for business or leisure, we ensure a seamless experience from arrival to departure."
  },
  { 
    icon: <FaHandshake size={24} color="#57007B" />, 
    title: "Investment & Business Setup", 
    description: "Our experts assist with business registration, licensing, and advisory services.",
    details: "We provide in-depth market analysis and strategic planning to help you establish and grow your business effectively."
  },
  { 
    icon: <FaBriefcase size={24} color="#57007B" />, 
    title: "Business Consulting", 
    description: "We provide professional business consulting services, including business plan development, project planning, and financial audits.",
    details: "Our goal is to help businesses optimize operations and drive growth."
  },
  { 
    icon: <FaUsers size={24} color="#57007B" />, 
    title: "HR & Administrative Support", 
    description: "We offer recruitment services, HR policy development, and employee training programs.",
    details: "Our HR solutions are designed to enhance workforce efficiency and compliance with industry standards."
  }
];

function Services() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="w-full flex flex-col items-center p-8 min-h-[500px]">
      <div className="w-20 h-1 bg-gradient-to-r from-[#57007B] to-[#F76680] mx-auto mt-2 mb-5" />
      <h2 className="text-gray-700 text-3xl font-bold text-center mb-6">
        Services <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">we offer</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[250px] mb-5">
        {services.map((service, index) => (
          <div
            key={index}
            className={`border p-6 rounded-lg shadow-md w-72 h-auto border-gray-300 transition-all duration-300 cursor-pointer ${selectedService === index ? "border-purple-500 scale-105" : ""}`}
            onClick={() => setSelectedService(selectedService === index ? null : index)}
          >
            <div className="flex flex-col items-start">
              <div className="p-1 rounded-full bg-gradient-to-r from-[#57007B] to-[#F76680]">
                <div className="bg-white p-2 rounded-full flex items-center justify-center">
                  {service.icon}
                </div>
              </div>
              <h3 className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent font-bold mt-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2">{service.description}</p>
              {selectedService === index && (
                <p className="text-gray-700 text-sm mt-3 border-t pt-3">{service.details}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        className="text-bold mt-4 bg-gradient-to-r from-[#6675F7] to-[#57007B] text-white px-6 py-2 rounded-lg shadow-md hover:bg-gradient-to-r from-[#6675F7] to-[#57007B] transition-all"
        onClick={() => navigate("/services")}
      >
        More Services
      </button>
    </div>
  );
}

export default Services;