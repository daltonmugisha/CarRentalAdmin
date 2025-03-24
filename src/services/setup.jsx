import { useState } from "react";

import { FaPhoneAlt } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";


const investmentServices = [
    {
      title: "Business Registration Assistance",
      subtitle: "Fast company setup with RDB.",
      description: "We provide comprehensive guidance on company registration with the Rwanda Development Board (RDB). The process includes preparing necessary documents, meeting legal requirements, and utilizing RDB's online business registration platform. This platform allows for swift registration, often within six working hours, facilitating efficient business setup.",
      image: "../assets/images/rdb.jpg"
    },
    {
      title: "Investment Certificate",
      subtitle: "Access incentives and benefits for investors.",
      description: "We assist businesses in obtaining an Investment Certificate, a crucial document that grants access to incentives such as tax breaks, customs exemptions, and government support. This certificate is essential for both local and foreign investors looking to maximize opportunities in Rwanda’s growing economy. It also enhances business credibility, making it easier to secure funding and partnerships. Our team guides you through the entire process, ensuring compliance with the Rwanda Development Board (RDB) requirements.",
      image: "../assets/images/cert.jpg"
    },
    {
      title: "Taxpayer Identification Number (TIN) Registration",
      subtitle: "Required for legal operations.",
      description: "We facilitate the process of obtaining a Taxpayer Identification Number (TIN) from the Rwanda Revenue Authority (RRA). A TIN is essential for tax compliance and legal business operations in Rwanda. The RRA provides TINs for individuals and entities engaging in taxable activities, including motor vehicle ownership and property transactions.",
      image: "../assets/images/rra.jpg"
    },
    {
      title: "Trade License (Patente)",
      subtitle: "Business operating license from local authorities.",
      description: "A Trade License (Patente) is a mandatory legal permit for businesses operating in Rwanda, issued by local authorities to ensure compliance with regulations. It applies to various sectors, including retail, manufacturing, hospitality, and IT. The process involves business registration, application submission, compliance checks, fee payment, and annual renewal. Failure to obtain or renew the license may result in penalties. We assist businesses with the entire process, ensuring smooth acquisition and compliance.",
      image: "../assets/images/rra1.jpg"
    },
    {
      title: "Sector-Specific Licenses",
      subtitle: "Required for specialized industries.",
      description: "We assist in obtaining sector-specific licenses tailored to your industry.",
      keyPoints: [
        "Construction & Real Estate – Assistance with building permits and Environmental Impact Assessment (EIA) approvals.",
        "Tourism & Hospitality – Facilitation of obtaining operating licenses from the Rwanda Development Board (RDB).",
        "Financial Services – Guidance on securing licenses from the National Bank of Rwanda (BNR).",
        "Healthcare & Pharmaceuticals – Support in acquiring licenses from the Rwanda Food and Drugs Authority (FDA).",
        "Import & Export Business – Assistance with customs registration and necessary permits.",
        "Transport & Logistics – Facilitation of obtaining operating licenses from the Rwanda Utilities Regulatory Authority (RURA)."
      ],
      image: "../assets/images/rdb2.jpg"
    }, // ✅ Added missing comma here
    {
        "title": "Work & Residency Permits in Rwanda",
        "subtitle": "Essential guidelines for foreign investors and employees.",
        "description": "Rwanda provides a streamlined process for obtaining work and residency permits, ensuring a smooth transition for foreign investors and employees. Below are key aspects to consider:",
        "keyPoints": [
          "Types of Permits – Includes Investor Permits for business owners, Work Permits for foreign employees, and Residence Permits for long-term stays.",
          "Eligibility – Open to foreign investors with registered businesses, skilled professionals, and employees hired by Rwandan companies.",
          "Application Process – Online submission via the Directorate General of Immigration and Emigration (DGIE) portal, requiring relevant documentation.",
          "Required Documents – Includes a valid passport, business registration certificate (for investors), employment contract (for employees), police clearance, and medical report (if required).",
          "Permit Duration & Renewal – Issued for 1 to 3 years, with renewal options based on continued eligibility and compliance.",
          "Fees & Costs – Varies by permit type, with some categories qualifying for exemptions or incentives.",
          "Key Authorities – Includes the DGIE, Rwanda Development Board (RDB) for investor support, and the Ministry of Labor for employment-related matters."
        ],
        "image": "../assets/images/kg6.jpg"
      }      
];

export default function InvestmentBusinessSetup() {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <div className="p-6 max-w-full mx-auto">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent text-center mb-6">
        Investment & Business Setup 
      </h2>
      <div className="space-y-6">
        {investmentServices.map((service, index) => (
          <div key={index} className="bg-white shadow-lg rounded-2xl p-6 flex flex-col md:flex-row w-full mx-auto">
            {index % 2 === 0 ? (
              <>
                <img src={service.image} alt={service.title} className="w-full md:w-1/3 h-60 object-cover rounded-md" />
                <div className="md:ml-6 mt-4 md:mt-0 flex-1">
                  <h3 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">{service.title}</h3>
                  <p className="text-gray-700 mt-2">{service.description}</p>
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
                  <h3 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">{service.title}</h3>
                  <p className="text-gray-700 mt-2">{service.description}</p>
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
      className="bg-gradient-to-r from-[#57007B] to-[#F76680] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-80 transition flex items-center justify-center gap-2"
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
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
            <button onClick={() => setIsPopupOpen(false)} className="absolute top-2 right-2 text-gray-700 hover:text-gray-900">
              <FaTimes className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">Investment & Business Setup</h2>
            <p className="text-xl">fill out this form we will reach you out in no time</p>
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
