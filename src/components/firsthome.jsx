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
      style={{ backgroundImage: "url('/image/1.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/60 flex flex-col justify-center text-left px-4 sm:px-8 lg:px-12 z-10">
      <h1 className="font-lobster lg:max-w-[450px] lg:text-[45px] text-[40px] h-[120px] sm:text-4xl font-bold bg-[#188bff] bg-clip-text text-transparent max-w-[400px] leading-tight">
          {displayText}
        </h1>
        <p className="font-lobster text-2xl italic text-gray-300 mb-4 md:max-6xl">
          Your Trusted Partner for Travel, Business & Investment in Rwanda
        </p>
        <p className="text-gray-200 max-w-[30pc]">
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
        className="bg-[#188bff] text-white bottom-[30px] md:bottom-[50px] px-5 py-2 rounded-lg text-base font-medium transition-transform absolute md:left-[150px] left-30 transform -translate-x-1/2 z-20"
        onClick={() => navigate("/bookNow")}
        style={{ width: '200px' }}
      >
        Get Started
      </motion.button>
    </motion.div>
  );
};

export default FirstHome;