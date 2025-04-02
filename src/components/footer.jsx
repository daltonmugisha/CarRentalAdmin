import { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";

const faqs = [
  {
    question: "What is Bonet Elite Services?",
    answer: "Bonet Elite Services is a premium business, travel, and investment solutions provider in Rwanda. We help entrepreneurs, investors, and travelers navigate Rwanda with ease by offering company registration, licensing, executive travel, and luxury accommodations."
  },
  {
    question: "What makes Bonet Elite Services different?",
    answer: "We offer a one-stop solution for business setup, investment consulting, executive travel, and serviced apartments. With our strong local expertise and connections, we ensure fast and hassle-free services for our clients."
  },
  {
    question: "How long does it take to register a business in Rwanda?",
    answer: "Business registration with the Rwanda Development Board (RDB) can take as little as 24 hours, but the complete process, including licensing and tax registration, may take 2-5 days, depending on the business type."
  },
  {
    question: "What documents are required for company registration?",
    answer: [
      "• Valid passport or national ID",
      "• Company name and structure",
      "• Business objectives and address",
      "• Shareholder and director details"
    ].join("\n")
  },
  {
    question: "Can you help obtain an investment certificate?",
    answer: "Yes! We assist investors in securing an investment certificate from RDB, which provides tax incentives, work permits, and other benefits."
  },
  {
    question: "Do you offer airport pickup and private transport?",
    answer: "Yes, we provide VIP airport transfers, private chauffeur services, and luxury car rentals for business travelers and tourists."
  },
  {
    question: "Can I book a full travel package through you?",
    answer: "Absolutely! We offer tailored travel experiences, including hotel bookings, guided tours, and business trip planning."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const navigate = useNavigate();

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-out", once: true });
  }, []);

  return (
    <motion.div 
      className="max-w-6xl mx-auto p-6"
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="w-20 h-1 bg-gradient-to-r from-[#57007B] to-[#F76680] mx-auto mt-2 mb-5"></div>
      <h2 className="text-3xl font-bold mb-4 text-center bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">FAQ</h2>
      <div className="space-y-4" data-aos="fade-down">
        {faqs.map((faq, index) => (
          <div key={index} className="border rounded-lg p-4 shadow-md bg-white cursor-pointer" onClick={() => toggleFAQ(index)}>
            <div className="flex justify-between items-center">
              <p className="font-bold text-gray-600">{faq.question}</p>
              {openIndex === index ? (
                <ChevronUp className="text-gray-500" />
              ) : (
                <ChevronDown className="text-gray-500" />
              )}
            </div>
            {openIndex === index && (
              <p className="text-gray-600 mt-2">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
      
      {/* Contact Section */}
      <div className="text-center mt-10" data-aos="fade-up">
  <div className="flex flex-col items-center gap-4">
    <p className="text-lg font-semibold text-gray-700">
      Still Have Questions? Contact Us for Personalized Assistance!
    </p>
    <button 
      onClick={() => navigate('/contact')} 
      className="flex items-center justify-center gap-2 px-6 py-3 text-white text-lg font-semibold rounded-lg bg-gradient-to-r from-[#57007B] to-[#F76680] shadow-md hover:scale-105 transition transform duration-300"
    >
      <PhoneCall className="text-white" size={20} />
      Get in Touch
    </button>
  </div>
</div>

    </motion.div>
  );
}