import { useState } from "react";
import { FaQuoteLeft, FaQuoteRight, FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const testimonials = [
  { id: 1, name: "Imran Khan", job: "Software Engineer", image: "/assets/images/2.jpg", review: "Implementing AI-powered automation has transformed our business..." },
  { id: 2, name: "Romeena De Silva", job: "Founder, Janet Cosmetics", image: "/assets/images/2.jpg", review: "With AI-enhanced customer support and booking automation..." },
  { id: 3, name: "John Doe", job: "CTO, Tech Solutions", image: "/assets/images/2.jpg", review: "AI-powered recommendations and automated workflows have streamlined..." },
  { id: 4, name: "Sarah Smith", job: "Marketing Lead", image: "/assets/images/2.jpg", review: "The AI-driven insights provided by Alcaline Solutions have revolutionized..." },
  { id: 5, name: "Michael Lee", job: "Entrepreneur", image: "/assets/images/2.jpg", review: "Thanks to AI-powered business insights, I now make data-driven decisions effortlessly..." },
];

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(testimonials[0]);

  const handleNext = () => {
    setIndex((prev) => (prev + 3 >= testimonials.length ? 0 : prev + 3));
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 3 < 0 ? testimonials.length - 3 : prev - 3));
  };

  const handleSelect = (person) => {
    setSelected(person);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -50 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8, ease: "easeOut" }} 
      viewport={{ once: true }}
      className="flex flex-col items-center text-center p-10 bg-white shadow-lg rounded-lg border-b border-gray-200"
    >
      <div className="w-20 h-1 bg-gradient-to-r from-[#57007B] to-[#F76680] mx-auto mt-2 mb-5"></div>
      <h2 className="text-3xl text-black font-semibold mt-6 mb-10">
        Why customers love <span className="font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">working with us</span>
      </h2>
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="flex items-center justify-center mt-4 text-gray-600 mb-10"
      >
        <FaQuoteLeft className="text-[#57007B] text-2xl" />
        <p className="px-4 max-w-xs">{selected.review}</p>
        <FaQuoteRight className="text-[#57007B] text-2xl" />
      </motion.div>

      <div className="relative flex items-center justify-center mt-6 mb-10 w-full">
        <button 
          onClick={handlePrev} 
          className="hidden md:block absolute left-0 bg-transparent border-2 border-[#57007B] rounded-full p-2 text-[#57007B] hover:bg-[#57007B] hover:text-white transition"
        >
          <FaChevronLeft size={20} />
        </button>
        
        <div className="flex space-x-10 overflow-x-auto snap-x snap-mandatory no-scrollbar md:overflow-visible">
          {testimonials.slice(index, index + 3).map((person) => (
            <motion.div 
              key={person.id} 
              className="flex flex-col items-center cursor-pointer snap-center"
              onClick={() => handleSelect(person)}
              initial={{ opacity: 0, y: -30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            >
              <div className={`w-20 h-20 rounded-full bg-gray-300 p-1 transition-all ${selected.id === person.id ? 'bg-purple-300 p-1' : ''}`}>
                <img src={person.image} alt={person.name} className="w-full h-full rounded-full" />
              </div>
              <div className="flex mt-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <h3 className="bg-gradient-to-r from-[#57007B] to-[#57007B] bg-clip-text text-transparent font-semibold mt-2">{person.name}</h3>
              <p className="text-gray-600 text-sm">{person.job}</p>
            </motion.div>
          ))}
        </div>

        <button 
          onClick={handleNext} 
          className="hidden md:block absolute right-0 bg-transparent border-2 border-[#57007B] rounded-full p-2 text-[#57007B] hover:bg-[#57007B] hover:text-white transition"
        >
          <FaChevronRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}

export default Testimonials;
