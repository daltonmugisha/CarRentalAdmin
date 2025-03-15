import { useState,useEffect } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";

const faqs = [
  {
    question: "How can AI improve customer support on my website?",
    answer: "AI-powered chatbots can handle FAQs, assist with bookings, and guide users through business registration, providing instant and accurate support."
  },
  {
    question: "What AI features can enhance automation?",
    answer: "AI can streamline operations with automated booking systems, personalized recommendations, AI-driven document assistance, and business insights."
  },
  {
    question: "How does the AI-powered booking system work?",
    answer: "The AI booking system can manage hotel, transport, and tour reservations, optimizing availability and providing real-time updates."
  },
  {
    question: "Can AI generate business insights and reports?",
    answer: "Yes, AI can analyze data trends and generate reports, helping businesses make informed decisions based on user behavior and market analysis."
  },
  {
    question: "What AI tools can be integrated for voice assistance?",
    answer: "Tools like Google Dialogflow, Amazon Lex, or OpenAI's Whisper can enable voice assistants to handle customer queries efficiently."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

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
      <h2 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">FAQ</h2>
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
    </motion.div>
  );
}