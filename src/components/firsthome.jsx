import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const FirstHome = () => {
  const navigate = useNavigate();
  const fullText = "Welcome To Bonet Elite Services";
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const typingSpeed = 100;
  const deletingSpeed = 50;

  useEffect(() => {
    const handleTyping = () => {
      if (!deleting) {
        if (displayText.length < fullText.length) {
          setDisplayText(fullText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(fullText.slice(0, displayText.length - 1));
        } else {
          setDeleting(false);
        }
      }
    };
    const timeout = setTimeout(handleTyping, deleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timeout);
  }, [displayText, deleting]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative w-full h-[80vh] bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/your-image.jpg')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center text-left px-4 sm:px-8 lg:px-12 z-10">
        <h1 className="font-lobster text-2xl sm:text-4xl h-[5vh] font-bold  bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
          {displayText}
        </h1>
        <p className="font-lobster text-lg italic text-gray-300 mt-10 mb-10 max-w-xl">
          Your Trusted Partner for Travel, Business & Investment in Rwanda
        </p>
        <p className="text-gray-200 max-w-2xl">
          We simplify your experience in Rwanda by offering tailored travel, business,
          and investment support. Whether you are a tourist, an entrepreneur, or a foreign 
          investor, we ensure a smooth and hassle-free journey from arrival to establishment.
        </p>
      </div>

      <motion.button 
        initial={{ opacity: 0, y: -50 }}
        animate={{
          opacity: 1,
          y: 0,
          boxShadow: [
            "0px 0px 0px rgba(87, 0, 123, 0.2)", 
            "0px 0px 10px rgba(87, 0, 123, 0.5)", 
            "0px 0px 0px rgba(87, 0, 123, 0.2)"
          ],
        }}
        whileHover={{ scale: 1.05 }}
        className="bg-gradient-to-r from-[#6675F7] to-[#57007B] text-white px-5 py-2 rounded-lg text-base font-medium transition-transform absolute left-[9pc] transform -translate-x-1/2 z-20"
        onClick={() => navigate("/map")}
        style={{ width: '200px', bottom: '100px' }}
      >
        Let's get started!
      </motion.button>

      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, y: 100, rotate: 0, opacity: 0 }}
            animate={{ scale: 1.3, y: -window.innerHeight, rotate: 360, opacity: 1 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear", delay: index * 0.3 }}
            className="absolute w-8 h-8 border-2 border-transparent rounded-full"
            style={{
              borderImage: "linear-gradient(to right, #57007B, #F76680) 1",
              top: "100%",
              left: `${(index % 10) * 10 + 5}%`,
              background: "transparent",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default FirstHome;