import { useState } from "react";
import { motion } from "framer-motion";
import { FaHotel, FaBriefcase, FaHandshake, FaUsers } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; 

const services = [
  { 
    icon: <FaHotel size={30} />, 
    title: "Travel & Hospitality", 
    description: "We offer comprehensive travel and hospitality services, including hotel booking, airport transfers, car rentals, and guided tours.", 
    details: "Whether for business or leisure, we ensure a seamless experience from arrival to departure.",
    route: "/travel"
  },
  { 
    icon: <FaBriefcase size={30} />, 
    title: "Investment & Business Setup", 
    description: "Our experts assist with business registration, licensing, and advisory services.", 
    details: "We provide in-depth market analysis and strategic planning to help you establish and grow your business effectively.",
    route: "/investment"
  },
  { 
    icon: <FaHandshake size={30} />, 
    title: "Business Consulting", 
    description: "We provide professional business consulting services, including business plan development, project planning, and financial audits.", 
    details: "Our goal is to help businesses optimize operations and drive growth.",
    route: "/consulting"
  },
  { 
    icon: <FaUsers size={30} />, 
    title: "HR & Administrative Support", 
    description: "We offer recruitment services, HR policy development, and employee training programs.", 
    details: "Our HR solutions are designed to enhance workforce efficiency and compliance with industry standards.",
    route: "/hr-support"
  }
];

function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null);
  const navigate = useNavigate(); // React Router navigation

  return (
    <div className="w-full flex flex-col items-center p-10 min-h-[600px]">
      <h2 className="text-gray-700 text-3xl font-bold text-center mb-8">
        Comprehensive <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Services</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className={`border p-4 rounded-lg shadow-lg transition-all duration-300 cursor-pointer w-full ${
              selectedService === index ? "border-purple-500 scale-105" : "border-gray-300"
            }`}
            onClick={() => setSelectedService(index)}
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col items-center text-center">
              <div className="p-3 rounded-full bg-gradient-to-r from-[#57007B] to-[#F76680] text-white mb-4">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.description}</p>

              {selectedService === index && (
                <div className="mt-3 w-full flex flex-col items-center">
                  <p className="text-gray-700 text-sm border-t pt-3">{service.details}</p>

                  {/* "More" Button */}
                  <button 
                    className="mt-4 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white font-semibold cursor-pointer rounded-lg w-30 h-10"
                    onClick={() => navigate(service.route)}
                  >
                    More
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default ServicesPage;
