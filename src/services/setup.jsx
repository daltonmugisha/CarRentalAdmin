import { useState } from "react";

import { FaPhoneAlt } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";


const investmentServices = [
  {
      title: "Business Registration Assistance",
      subtitle: "Fast company setup with RDB.",
      description: "We provide guidance on company registration with RDB, ensuring legal compliance and a smooth setup, often completed within six hours.",
      image: "../assets/images/rdb.jpg"
  },
  {
      title: "Investment Certificate",
      subtitle: "Access incentives and benefits for investors.",
      description: "We assist businesses in obtaining an Investment Certificate, granting access to tax incentives, exemptions, and government support, enhancing credibility and investment opportunities.",
      image: "../assets/images/cert.jpg"
  },
  {
      title: "Taxpayer Identification Number (TIN) Registration",
      subtitle: "Required for legal operations.",
      description: "We help businesses acquire a TIN from RRA, essential for tax compliance and legal operations, including transactions and property ownership.",
      image: "../assets/images/rra.jpg"
  },
  {
      title: "Trade License (Patente)",
      subtitle: "Business operating license from local authorities.",
      description: "A Trade License is mandatory for businesses in Rwanda. We assist in obtaining and renewing it to ensure compliance and avoid penalties.",
      image: "../assets/images/rra1.jpg"
  },
  {
      title: "Sector-Specific Licenses",
      subtitle: "Required for specialized industries.",
      description: "We facilitate licensing for various industries, including construction, tourism, finance, healthcare, import/export, and logistics, ensuring full regulatory compliance.",
      image: "../assets/images/rdb2.jpg"
  },
  {
      title: "Work & Residency Permits in Rwanda",
      subtitle: "Essential guidelines for foreign investors and employees.",
      description: "We assist foreign investors and employees in obtaining work and residency permits through Rwanda’s streamlined process, ensuring smooth legal entry and stay.",
      image: "../assets/images/kg6.jpg"
  }
];



export default function InvestmentBusinessSetup() {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <div className="p-6 max-w-full mx-auto">
      <h2 className="text-3xl font-bold bg-[#188bff] bg-clip-text text-transparent text-center mb-6">
        Investment & Business Setup 
      </h2>
      <div className="space-y-6">
        {investmentServices.map((service, index) => (
          <div key={index} className="bg-white shadow-lg rounded-2xl p-6 flex flex-col md:flex-row w-full mx-auto">
            {index % 2 === 0 ? (
              <>
                <img src={service.image} alt={service.title} className="w-full md:w-1/3 h-60 object-cover rounded-md" />
                <div className="md:ml-6 mt-4 md:mt-0 flex-1">
                  <h3 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent">{service.title}</h3>
                  <p className="text-gray-700 mt-2 ">{service.description}</p>
                  {service.keyPoints && (
                    <ul className="list-disc ml-6 mt-2 text-gray-700">
                      {service.keyPoints.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="md:mr-6 mt-4 md:mt-0 flex-1">
                  <h3 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent">{service.title}</h3>
                  <p className="text-gray-700 mt-2 ">{service.description}</p>
                  {service.keyPoints && (
                    <ul className="list-disc ml-6 mt-2 text-gray-700">
                      {service.keyPoints.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <img src={service.image} alt={service.title} className="w-full md:w-1/3 h-60 object-cover rounded-md" />
              </>
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-6">
      <div className="flex flex-col md:flex-row items-center justify-center gap-4">
    <button
      onClick={() => setIsPopupOpen(true)}
      className="bg-[#188bff] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-80 transition flex items-center justify-center gap-2"
    >
      <FaPhoneAlt /> Need help starting or expanding your business? Let’s talk!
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
  <div className="fixed mt-15 inset-0 bg-black/70 flex items-center justify-center p-4">
    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
      <button onClick={() => setIsPopupOpen(false)} className="absolute top-2 right-2 text-gray-700 hover:text-gray-900">
        <FaTimes className="w-6 h-6" />
      </button>
      <h2 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent mb-4">Investment & Business Setup</h2>
      <p className="text-[15px] mb-4 text-gray-500">Fill out this form, and we will reach out to you in no time</p>
      <input type="text" placeholder="Full Names" className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3" />
      <input type="email" placeholder="Email" className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3" />
      <input type="text" placeholder="Contact Number" className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3" />
      <textarea placeholder="Write the full description of the service you want" className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3" rows="4"></textarea>
      <div className="flex justify-end space-x-2">
        <button onClick={() => setIsPopupOpen(false)} className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500">Cancel</button>
        <button className="px-4 py-2 bg-[#188bff] text-white rounded-md hover:opacity-80">Submit</button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}
