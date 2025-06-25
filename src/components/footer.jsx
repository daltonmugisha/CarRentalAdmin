import { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axios from "axios";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
   const [faqs, setFaqs] = useState([]);
  const navigate = useNavigate();
  const { t } = useTranslation();

  //const faqs = t("faq.items", { returnObjects: true });

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-out", once: true });
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    try {
      const response = await axios.get("https://switchiify.net.rw/bonetProject/backend/public/faqs");
      setFaqs(response.data);
    } catch (error) {
      console.error("Error fetching FAQs:", error);
    }
  };

  return (
    <motion.div 
      className="max-w-6xl mx-auto p-6"
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="w-20 h-1 bg-[#188bff] mx-auto mt-2 mb-5"></div>
      <h2 className="text-3xl font-bold mb-4 text-center bg-[#188bff] bg-clip-text text-transparent">FAQ</h2>

      <div className="space-y-4" data-aos="fade-down">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className="border rounded-lg p-4 shadow-md bg-white cursor-pointer" 
            onClick={() => toggleFAQ(index)}
          >
            <div className="flex justify-between items-center">
              <p className="font-bold text-gray-600">{faq.question}</p>
              {openIndex === index ? (
                <ChevronUp className="text-gray-500" />
              ) : (
                <ChevronDown className="text-gray-500" />
              )}
            </div>
            {openIndex === index && (
              <p className="whitespace-pre-line text-gray-600 mt-2">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="text-center mt-10" data-aos="fade-up">
        <div className="flex flex-col items-center gap-4">
          <p className="text-lg font-semibold text-gray-700">
            {t("faq.contactPrompt")}
          </p>
          <button 
            onClick={() => navigate('/contact')} 
            className="flex items-center justify-center gap-2 px-6 py-3 text-white text-lg font-semibold rounded-lg bg-[#188bff] shadow-md hover:scale-105 transition transform duration-300"
          >
            <PhoneCall className="text-white" size={20} />
            Get in Touch
          </button>
        </div>
      </div>
    </motion.div>
  );
}
