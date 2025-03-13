import { useState } from "react";
import { FaQuoteLeft, FaQuoteRight, FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";

const testimonials = [
    { 
      id: 1, name: "Imran Khan", job: "Software Engineer", image: "/assets/images/2.jpg", review: "Implementing AI-powered automation has transformed our business. From chatbots handling customer queries to AI-driven insights, the efficiency boost is remarkable. Alcaline Solutions' expertise in AI integration is outstanding!" 
    },
    { 
      id: 2, name: "Romeena De Silva", job: "Founder, Janet Cosmetics", image: "/assets/images/2.jpg", review: "With AI-enhanced customer support and booking automation, we’ve seen a significant reduction in manual work. Alcaline Solutions built a system that truly understands our customers' needs!" 
    },
    { 
      id: 3, name: "John Doe", job: "CTO, Tech Solutions", image: "/assets/images/2.jpg", review: "AI-powered recommendations and automated workflows have streamlined our operations. The AI chatbot developed by Alcaline Solutions significantly improved our response times and customer engagement." 
    },
    { 
      id: 4, name: "Sarah Smith", job: "Marketing Lead", image: "/assets/images/2.jpg", review: "The AI-driven insights provided by Alcaline Solutions have revolutionized our marketing strategy. Predictive analytics and automation tools helped us personalize customer interactions at scale." 
    },
    { 
      id: 5, name: "Michael Lee", job: "Entrepreneur", image: "/assets/images/2.jpg", review: "Thanks to AI-powered business insights, I now make data-driven decisions effortlessly. The automated document assistance has also simplified business setup processes." 
    },
    { 
      id: 6,  name: "David Brown", job: "Product Manager", image: "/assets/images/2.jpg", review: "The AI-driven booking system has been a game-changer for our business. It efficiently manages hotel, transport, and tour bookings, enhancing the customer experience seamlessly." 
    },
    { 
      id: 7, name: "Sophia Wilson", job: "Creative Director", image: "/assets/images/2.jpg", review: "AI-powered personalization has improved our engagement rates. The chatbot and voice assistant make customer interactions more intuitive and effective." 
    },
    { 
      id: 8, name: "Emma Davis", job: "UX Designer", image: "/assets/images/2.jpg", review: "The AI-driven user experience enhancements built by Alcaline Solutions have been fantastic. Personalized recommendations and automated processes make our platform more user-friendly." 
    },
    { 
      id: 9, name: "Chris White", job: "CEO, StartupX", image: "/assets/images/2.jpg", review: "AI-powered automation has helped us scale operations efficiently. The predictive analytics feature is a game-changer for business growth." 
    },
    { 
      id: 10, name: "Anna Johnson", job: "Freelancer", image: "/assets/images/2.jpg", review: "AI-powered document processing and virtual assistants have saved me hours of work. The efficiency boost is incredible!" 
    }
  ];

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(testimonials[0]);

  const handleNext = () => {
    setIndex((prev) => (prev + 5 >= testimonials.length ? 0 : prev + 5));
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 5 < 0 ? testimonials.length - 5 : prev - 5));
  };

  const handleSelect = (person) => {
    setSelected(person);
  };

  return (
    <div className="flex flex-col items-center text-center p-10 bg-white shadow-lg rounded-lg">
        <div className="w-20 h-1 bg-gradient-to-r from-[#57007B] to-[#F76680] mx-auto mt-2 mb-5"></div>
      <h2 className="text-3xl text-black font-semibold mt-6 mb-10">
        Why customers love <span className="font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">working with us</span>
      </h2>
      <div className="flex items-center justify-center mt-4 text-gray-600 mb-10">
        <FaQuoteLeft className="text-[#57007B] text-2xl mb-25" />
        <p className="px-4 "style={{maxWidth:'400px'}}>{selected.review}</p>
        <FaQuoteRight className="text-[#57007B] text-2xl mt-25" />
      </div>
      <div className="relative flex items-center justify-center mt-6 mb-10">
        <button onClick={handlePrev} className="absolute bg-transparent border-2 border-[#57007B] rounded-full p-2 text-[#57007B] hover:bg-[#57007B] hover:text-white transition"style={{marginRight:'70pc'}}>
          <FaChevronLeft size={20} />
        </button>
        <div className="flex space-x-10">
          {testimonials.slice(index, index + 5).map((person) => (
            <div key={person.id} className="flex flex-col items-center cursor-pointer" onClick={() => handleSelect(person)}>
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
            </div>
          ))}
        </div>
        <button onClick={handleNext} className="absolute bg-transparent border-2 border-[#57007B] rounded-full p-2 text-[#57007B] hover:bg-[#57007B] hover:text-white transition" style={{marginLeft:'70pc'}}>
          <FaChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

export default Testimonials;
