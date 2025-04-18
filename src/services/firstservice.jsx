import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const FirstService = () => {
  const fullText = "Welcome To Bonet Elite Services";
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const typingSpeed = 150;
    const deletingSpeed = 100;
    let timer;

    if (!isDeleting && index < fullText.length) {
      timer = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex((prev) => prev + 1);
      }, typingSpeed);
    } else if (isDeleting && index > 0) {
      timer = setTimeout(() => {
        setText((prev) => prev.slice(0, -1));
        setIndex((prev) => prev - 1);
      }, deletingSpeed);
    } else if (!isDeleting && index === fullText.length) {
      setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && index === 0) {
      setTimeout(() => setIsDeleting(false), 1000);
    }

    return () => clearTimeout(timer);
  }, [index, isDeleting]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative w-full h-[70vh] bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/image/2.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
      <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
      <h1 className="font-lobster text-5xl h-[190px] sm:text-5xl font-bold bg-[#188bff] bg-clip-text text-transparent max-w-[300px] leading-tight">
          {text}
        </h1>
        <p className="text-2xl text-gray-200 mt-4 max-w-2xl">
          Your Trusted Partner for Travel, Business & Investment in Rwanda
        </p>
      </div>
      {/* <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, y: 100, rotate: 0, opacity: 0 }}
            animate={{ scale: 1.3, y: -window.innerHeight, rotate: 360, opacity: 1 }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
            className="absolute w-8 h-8 border-2 border-transparent rounded-full"
            style={{
              borderImage: "linear-gradient(to right, #57007B, #F76680) 1",
              top: "100%",
              left: `${(index % 10) * 10 + 5}%`,
              background: "transparent",
            }}
          />
        ))}
      </div> */}
    </motion.div>
  );
};

export default FirstService;