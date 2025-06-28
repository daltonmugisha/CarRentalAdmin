import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const SecondService = () => {
  const { t } = useTranslation();
  const fullText = t("home.welcomeText");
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
  }, [index, isDeleting, fullText]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative w-full h-[70vh] bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/image/7.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
        <h1 className="font-lobster text-5xl max-w-[400px] h-[190px] sm:text-7xl font-bold bg-[#188bff] bg-clip-text text-transparent sm:max-w-[700px] leading-tight">
          {text}
        </h1>
        <p className="text-2xl text-gray-200 mt-4 max-w-2xl">
          {t("home.tagline")}
        </p>
      </div>
    </motion.div>
  );
};

export default SecondService;
