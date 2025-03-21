import { useState } from "react";
import { FaQuoteLeft, FaQuoteRight, FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const testimonials = [
  { 
    "id": 1, 
    "name": "Kwame Osei", 
    "job": "Software Developer", 
    "image": "/assets/images/rev1.jfif", 
    "review": "This booking system has saved me so much time! Clients can schedule meetings easily, and I get automatic notifications. It reduces no-shows and makes my work more organized. Highly recommended for businesses that rely on appointments." 
  },
  { 
    "id": 2, 
    "name": "Aisha Njoroge", 
    "job": "Founder, Beauty Glow", 
    "image": "/assets/images/rev2.jfif", 
    "review": "Before using this system, managing client appointments was a nightmare. Now, bookings are automated, reminders are sent on time, and my customers love the convenience. It has helped me grow my business and improve customer satisfaction." 
  },
  { 
    "id": 3, 
    "name": "Fatima Diallo", 
    "job": "CTO", 
    "image": "/assets/images/rev4.webp", 
    "review": "This system has changed how we handle bookings in our company. Clients can book appointments anytime, and our team gets real-time updates. The automation reduces mistakes, and we can focus more on delivering quality services instead of managing schedules." 
  },
  { 
    "id": 4, 
    "name": "Zainab Kamara", 
    "job": "Marketing Manager", 
    "image": "/assets/images/rev5.webp", 
    "review": "Since we started using this booking platform, our customer engagement has improved a lot. The automated confirmations and reminders keep our clients informed, and we no longer have to deal with double bookings. It's a game changer for any business!" 
  },
  { 
    "id": 5, 
    "name": "Daniel Okafor", 
    "job": "Entrepreneur", 
    "image": "/assets/images/rev6.jpg", 
    "review": "This system has made appointment scheduling effortless. Customers can book without calling, and I can see all my bookings in one place. It saves me time, reduces errors, and gives my business a more professional image." 
  }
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
      <h2 className="text-gray-700 text-3xl font-bold text-center mb-6">
        Why customers lo<span className="font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">ve  working with us</span>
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
