import { useState } from "react";
import { FaPhoneAlt, FaTimes } from "react-icons/fa";

const services = [
    
        {
          "title": "Business Plan Development",
          "subtitle": "For startups, funding applications, and expansions.",
          "description": "We create comprehensive business plans tailored to your needs, ensuring clarity in your goals, financial projections, and strategic vision. Our business plans help secure investor confidence, align stakeholders, and streamline growth strategies. We conduct thorough market research to validate opportunities and mitigate risks. Whether you’re launching, expanding, or seeking funding, we craft a roadmap to success.",
          "image": "../assets/images/dev.webp",
          "align": "left"
        },
        {
          "title": "Project Planning & Management",
          "subtitle": "Structuring, budgeting, and execution.",
          "description": "Our experts help structure and manage your projects effectively, ensuring optimal budgeting and seamless execution for success. We provide detailed planning frameworks to enhance efficiency and mitigate project risks. Our approach includes resource allocation, timeline management, and performance tracking. From concept to completion, we guide you every step of the way.",
          "image": "../assets/images/ff.jpg",
          "align": "right"
        },
        {
          "title": "Financial Advisory & Risk Management",
          "subtitle": "Investment strategies, cost reduction, and profitability analysis.",
          "description": "We provide insightful financial advisory services to optimize investments, reduce costs, and maximize profitability with minimized risks. Our team helps identify opportunities for growth while mitigating potential financial pitfalls. We analyze cash flow trends, forecast future earnings, and develop sustainable financial strategies. Our risk assessment techniques ensure stability and long-term success.",
          "image": "../assets/images/rr.webp",
          "align": "left"
        },
        {
          "title": "Auditing & Compliance Support",
          "subtitle": "Guidance in finding reputable auditors and ensuring regulatory compliance.",
          "description": "We assist in navigating auditing processes, ensuring full regulatory compliance while helping you connect with trusted auditing professionals. Our services include compliance checks, risk assessments, and reporting guidance. We help businesses adhere to financial and legal standards, preventing costly penalties. With our expertise, you stay audit-ready and maintain financial transparency.",
          "image": "../assets/images/audit.jpg",
          "align": "right"
        },
    ];
      

export default function BusinessConsulting() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  
  return (
    <div className="p-8 max-w-full mx-auto">
      <h2 className="text-4xl font-bold bg-[#188bff] bg-clip-text text-transparent text-center mb-8">
        Business Consulting
      </h2>
      <div className="grid gap-8">
        {services.map((service, index) => (
          <div 
            key={index} 
            className={`flex flex-col md:flex-row ${service.align === "right" ? "md:flex-row-reverse" : ""} bg-white p-6 rounded-2xl shadow-lg w-full mx-4`}
          >
            <img src={service.image} alt={service.title} className="w-full md:w-2/5 h-auto object-cover rounded-lg" />
            <div className="flex-1 p-6">
              <h3 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent">{service.title}</h3>
              <p className="text-lg text-gray-700 font-medium mt-2">{service.subtitle}</p>
              <p className="text-gray-600 mt-2">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-[#188bff] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-80 transition flex items-center justify-center gap-2"
          >
            <FaPhoneAlt /> Want expert business guidance? Schedule a consultation today!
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
      <h2 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent mb-4">Business Consulting</h2>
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
