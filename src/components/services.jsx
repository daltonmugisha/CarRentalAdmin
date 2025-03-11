import { useState } from "react";

const services = [
  { icon: "\u{1F4BB}", title: "Web Design & Development", description: "A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age." },
  { icon: "\u{1F4F1}", title: "Mobile App Development", description: "A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age." },
  { icon: "\u{1F4BE}", title: "Software Testing Service", description: "A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age." },
  { icon: "\u{1F4E1}", title: "Digital Marketing", description: "A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age." },
];

function Services() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <div className="w-full flex flex-col items-center p-8 min-h-[500px]">
      <h2 className="text-black text-2xl font-bold text-center mb-6">
        Services <span className="text-purple-700">we offer</span>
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
              <div className="p-2 border-2 border-purple-500 rounded-full text-2xl mb-3">
                {service.icon}
              </div>
              <h3 className="text-purple-500 font-bold">{service.title}</h3>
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
