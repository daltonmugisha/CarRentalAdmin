import { useState } from "react";
import { FaQuoteLeft, FaQuoteRight, FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";

const testimonials = [
  { id: 1, name: "Imran Khan", job: "Software Engineer", image: "/assets/images/2.jpg", review: "Without any doubt I recommend Alcaline Solutions as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else." },
  { id: 2, name: "Romeena De Silva", job: "Janet Cosmetics", image: "/assets/images/2.jpg", review: "Without any doubt I recommend Alcaline Solutions as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else." },
  { id: 3, name: "John Doe", job: "Tech Solutions", image: "/assets/images/2.jpg", review: "Without any doubt I recommend Alcaline Solutions as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else." },
  { id: 4, name: "Sarah Smith", job: "Marketing Lead", image: "/assets/images/2.jpg", review: "Without any doubt I recommend Alcaline Solutions as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else." },
  { id: 5, name: "Michael Lee", job: "Entrepreneur", image: "/assets/images/2.jpg", review: "Without any doubt I recommend Alcaline Solutions as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else." },
  { id: 6, name: "David Brown", job: "Product Manager", image: "/assets/images/2.jpg", review: "Without any doubt I recommend Alcaline Solutions as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else." },
  { id: 7, name: "Sophia Wilson", job: "Creative Director", image: "/assets/images/2.jpg", review: "Without any doubt I recommend Alcaline Solutions as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else." },
  { id: 8, name: "Emma Davis", job: "Designer", image: "/assets/images/2.jpg", review: "Without any doubt I recommend Alcaline Solutions as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else." },
  { id: 9, name: "Chris White", job: "CEO, StartupX", image: "/assets/images/2.jpg", review: "Without any doubt I recommend Alcaline Solutions as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else." },
  { id: 10, name: "Anna Johnson", job: "Freelancer", image: "/assets/images/2.jpg", review: "Without any doubt I recommend Alcaline Solutions as one of the best web design and digital marketing agencies. One of the best agencies I’ve came across so far. Wouldn’t be hesitated to introduce their work to someone else." }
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
      <h2 className="text-3xl text-black font-semibold mt-6 mb-10">
        Why customers love <span className="font-bold text-purple-700">working with us</span>
      </h2>
      <div className="flex items-center justify-center mt-4 text-gray-600 mb-10">
        <FaQuoteLeft className="text-purple-500 text-2xl mb-25" />
        <p className="px-4 "style={{maxWidth:'400px'}}>{selected.review}</p>
        <FaQuoteRight className="text-purple-500 text-2xl mt-25" />
      </div>
      <div className="relative flex items-center justify-center mt-6 mb-10">
        <button onClick={handlePrev} className="absolute bg-transparent border-2 border-purple-500 rounded-full p-2 text-purple-500 hover:bg-purple-500 hover:text-white transition"style={{marginRight:'70pc'}}>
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
              <h3 className="text-purple-500 font-semibold mt-2">{person.name}</h3>
              <p className="text-black text-sm">{person.job}</p>
            </div>
          ))}
        </div>
        <button onClick={handleNext} className="absolute bg-transparent border-2 border-purple-500 rounded-full p-2 text-purple-500 hover:bg-purple-500 hover:text-white transition" style={{marginLeft:'70pc'}}>
          <FaChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

export default Testimonials;
