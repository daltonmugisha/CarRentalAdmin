import { useState } from "react";

const services = [
  { icon: "\u{1F4E6}", title: "AI-Powered Booking", description: "Automate your booking process with AI, ensuring quick, hassle-free reservations tailored to your needs." },
  { icon: "\u{1F4C5}", title: "AI-Powered Scheduling", description: "Seamlessly manage your appointments with AI-driven scheduling that optimizes your time and availability." },
  { icon: "\u{1F4CA}", title: "Business Insights & Reporting", description: "Gain valuable insights and detailed reports through AI-driven analytics to enhance decision-making and efficiency." },
  { icon: "\u{1F4A1}", title: "Personalized Recommendations", description: "AI analyzes user preferences to provide tailored suggestions, improving engagement and customer experience." }
];

function Services() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <div className="w-full flex flex-col items-center p-8 min-h-[500px]">
        <div className="w-20 h-1 bg-gradient-to-r from-[#57007B] to-[#F76680] mx-auto mt-2 mb-5"></div>
      <h2 className="text-black text-2xl font-bold text-center mb-6">
        Services <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">we offer</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[250px] mb-5">
        {services.map((service, index) => (
          <div
            key={index}
            className={`border p-6 rounded-lg shadow-md w-72 h-72 transition-all duration-300 cursor-pointer ${
              selectedIndex === index ? "border-purple-500 translate-y-6" : "border-gray-300"
            }`}
            onClick={() => setSelectedIndex(index)}
          >
            <div className="flex flex-col items-start">
            <div className="p-1 rounded-full text-2xl mb-3 bg-gradient-to-r from-[#57007B] to-[#F76680]">
           <div className="bg-white p-1 rounded-full flex items-center justify-center">
          {service.icon}
           </div>
         </div>

              <h3 className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent font-bold">{service.title}</h3>
              <p className="text-gray-600 text-sm mt-2">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="text-bold mt-4 bg-gradient-to-r from-[#6675F7] to-[#57007B] text-white px-6 py-2 rounded-lg shadow-md hover:bg-gradient-to-r from-[#6675F7] to-[#57007B] transition-all">
        More Services
      </button>
    </div>
  );
}

export default Services;
