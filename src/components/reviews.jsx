import { useState } from "react";
import { FaQuoteLeft, FaQuoteRight, FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const testimonials = [
  { 
    "id": 1, 
    "name": "Jeanne Uwase", 
    "job": "Software Developer", 
    "image": "/assets/images/alice.webp", 
    "review": "This booking system has helped me manage my appointments more efficiently. I no longer miss client meetings, and the reminders are so helpful. It’s a game-changer for my work!" 
  },
  { 
    "id": 2, 
    "name": "Patricia Mukamurigo", 
    "job": "Founder, Beauty Glow", 
    "image": "/assets/images/rev4.webp", 
    "review": "The booking system has made managing client appointments so much easier. It's streamlined my scheduling and made it much more convenient for clients. I can’t imagine running my business without it!" 
  },
  { 
    "id": 3, 
    "name": "Eric Niyonzima", 
    "job": "CTO", 
    "image": "/assets/images/david.jpg", 
    "review": "This system has transformed the way we manage bookings in our company. It’s automated, reliable, and keeps everyone on track. It’s made a huge difference for our productivity." 
  },
  { 
    "id": 4, 
    "name": "Amina Nyiransengimana", 
    "job": "Marketing Manager", 
    "image": "/assets/images/rev5.webp", 
    "review": "Since implementing this booking system, our customer engagement has skyrocketed. Automated reminders and easy scheduling have made our business operations smoother and our clients happier!" 
  },
  { 
    "id": 5, 
    "name": "Jean-Claude Habimana", 
    "job": "Entrepreneur", 
    "image": "/assets/images/jean.webp", 
    "review": "This booking platform has been a game-changer for my business. Customers can book their appointments at their convenience, and I can manage them all in one place. It’s saved me so much time!" 
  },
  { 
    "id": 6, 
    "name": "Samuel Nkurunziza", 
    "job": "Entrepreneur", 
    "image": "/assets/images/1.jpg", 
    "review": "I used to struggle with manual appointment scheduling, but this system has made everything seamless. Clients love the ease of booking, and I can focus on delivering great service." 
  },
  { 
    "id": 7, 
    "name": "Diane Uwimana", 
    "job": "Project Manager", 
    "image": "/assets/images/diana1.webp", 
    "review": "This system has taken my business to the next level. Clients love the easy booking process, and I’ve been able to save a lot of time. The automatic reminders are particularly useful!" 
  },
  { 
    "id": 8, 
    "name": "Moses Mugenzi", 
    "job": "Operations Manager", 
    "image": "/assets/images/rev6.jpg", 
    "review": "I can’t believe how much easier my job has become with this system. Clients can book online, and everything is automatically updated. It’s an essential tool for any business." 
  },
  { 
    "id": 9, 
    "name": "Solange Ingabire", 
    "job": "Customer Relations", 
    "image": "/assets/images/solange.jpg", 
    "review": "The booking system has made my work so much easier. Clients can book and reschedule with ease, and I can focus on delivering great customer service without worrying about missed appointments." 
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
