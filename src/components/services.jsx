import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Box, Clock, LineChart, Sparkles } from "lucide-react";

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
  { icon: <GradientIcon Icon={Box} />, title: "AI-Powered Booking", description: "Automate your booking process with AI, ensuring quick, hassle-free reservations tailored to your needs." },
  { icon: <GradientIcon Icon={Clock} />, title: "AI-Powered Scheduling", description: "Seamlessly manage your appointments with AI-driven scheduling that optimizes your time and availability." },
  { icon: <GradientIcon Icon={LineChart} />, title: "Business Insights & Reporting", description: "Gain valuable insights and detailed reports through AI-driven analytics to enhance decision-making and efficiency." },
  { icon: <GradientIcon Icon={Sparkles} />, title: "Personalized Recommendations", description: "AI analyzes user preferences to provide tailored suggestions, improving engagement and customer experience." }
];

function Services() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-out", once: true });
  }, []);

  return (
    <div className="w-full flex flex-col items-center p-8 min-h-[500px]" data-aos="fade-up">
      <div className="w-20 h-1 bg-gradient-to-r from-[#57007B] to-[#F76680] mx-auto mt-2 mb-5" data-aos="fade-up" />
      <h2 className="text-black text-3xl font-semibold text-center mb-6" data-aos="fade-up">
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
            data-aos="fade-up"
            data-aos-delay={`${index * 150}`}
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
            </div>
          </div>
        ))}
      </div>

      <button
        className="text-bold mt-4 bg-gradient-to-r from-[#6675F7] to-[#57007B] text-white px-6 py-2 rounded-lg shadow-md hover:bg-gradient-to-r from-[#6675F7] to-[#57007B] transition-all"
        data-aos="fade-up"
      >
        More Services
      </button>
    </div>
  );
}

export default Services;
