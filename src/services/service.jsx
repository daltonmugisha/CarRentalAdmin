import { useState } from "react";
import { FaRobot, FaCalendarAlt, FaChartLine, FaLightbulb, FaTools, FaHeadset } from "react-icons/fa";

const services = [
  { icon: <FaRobot size={30} />, title: "AI-Powered Booking", description: "Automate and simplify your booking process using AI technology for faster and hassle-free reservations.", details: "Our AI-driven booking system ensures seamless scheduling, eliminating conflicts and saving time for businesses and customers alike." },
  { icon: <FaCalendarAlt size={30} />, title: "AI Scheduling & Reminders", description: "Optimize time management with AI-driven scheduling and smart reminders.", details: "Our system integrates with calendars and sends smart reminders to minimize no-shows and maximize productivity." },
  { icon: <FaChartLine size={30} />, title: "Business Analytics & Insights", description: "Use AI-powered analytics to track performance, identify trends, and make data-driven decisions.", details: "Leverage predictive analytics to optimize your operations, increase revenue, and gain valuable business insights." },
  { icon: <FaLightbulb size={30} />, title: "Smart Recommendations", description: "Deliver personalized suggestions based on user behavior and preferences.", details: "AI analyzes customer interactions to provide tailored recommendations, enhancing engagement and satisfaction." },
  { icon: <FaTools size={30} />, title: "Automated Maintenance & Support", description: "Ensure smooth operations with proactive AI-driven maintenance and support.", details: "Our AI detects system issues before they occur, providing automated troubleshooting and solutions." },
  { icon: <FaHeadset size={30} />, title: "24/7 AI Customer Assistance", description: "Offer round-the-clock support with AI chatbots and virtual assistants.", details: "Our AI-powered assistants provide instant responses, resolving customer queries efficiently at any time of day." }
];

function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="w-full flex flex-col items-center p-10 min-h-[600px]">
      <h2 className="text-black text-3xl font-bold text-center mb-8">
        Comprehensive <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">AI Services</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[350px]">
        {services.map((service, index) => (
          <div
            key={index}
            className={`border p-6 rounded-lg shadow-lg transition-all duration-300 cursor-pointer ${
              selectedService === index ? "border-purple-500 scale-105" : "border-gray-300"
            }`}
            onClick={() => setSelectedService(index)}
          >
            <div className="flex flex-col items-center text-center">
              <div className="p-3 rounded-full bg-gradient-to-r from-[#57007B] to-[#F76680] text-white mb-4">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
              {selectedService === index && (
                <p className="text-gray-700 text-sm mt-3 border-t pt-3">{service.details}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <button className="text-bold mt-6 bg-gradient-to-r from-[#6675F7] to-[#57007B] text-white px-6 py-3 rounded-lg shadow-md transition-all hover:scale-105">
        Explore More Services
      </button>
    </div>
  );
}

export default ServicesPage;
