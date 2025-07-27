import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axios from "axios";

const FirstHome = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const fullText = t("welcome_message");
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const typingSpeed = 100;
  const deletingSpeed = 50;

 
  const [ads, setAds] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAd, setShowAd] = useState(false);

  // Typing Effect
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
  }, [displayText, deleting, fullText]);

  // Fetch and filter ads with time > 0
  useEffect(() => {
    axios
      .get("https://switchiify.net.rw/bonetProject/backend/public/advertisements")
      .then((res) => {
        const validAds = res.data.filter((ad) => Number(ad.time) > 0);
        setAds(validAds);
      })
      .catch((err) => console.error("Ad fetch error:", err));
  }, []);

  // Show First Ad after 3s
  useEffect(() => {
    if (ads.length === 0) return;
    const showTimer = setTimeout(() => setShowAd(true), 3000);
    return () => clearTimeout(showTimer);
  }, [ads]);

  // Rotate ads based on ad.time
  useEffect(() => {
    if (!showAd || ads.length <= 1) return;

    const currentAd = ads[currentIndex];
    const delay = Number(currentAd.time) * 1000 || 8000;

    const rotateTimer = setTimeout(() => {
      setShowAd(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % ads.length);
        setShowAd(true);
      }, 500);
    }, delay);

    return () => clearTimeout(rotateTimer);
  }, [showAd, ads, currentIndex]);

  const handleCloseAd = () => setShowAd(false);
  const ad = ads[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative w-full h-[80vh] bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/image/1.jpg')" }}
    >
      {/* 🔲 Overlay */}
      <div className="absolute inset-0 bg-black/60 flex flex-col justify-center text-left px-4 sm:px-8 lg:px-12 z-10">
        <h1 className="font-Inder lg:max-w-[450px] lg:text-[45px] text-[40px] h-[120px] sm:text-4xl  bg-[#188bff] bg-clip-text text-transparent max-w-[800px] leading-tight">
          {displayText}
        </h1>
        <p className="font-Inder text-2xl italic text-gray-300 mb-4 md:max-6xl">
          {t("subtitle")}
        </p>
        <p className="font-Inder text-gray-200 max-w-[30pc]">
          {t("description")}
        </p>
      </div>

      {/* 👇 Get Started Button */}
      <motion.button
        initial={{ opacity: 0, y: -50 }}
        animate={{
          opacity: 1,
          y: 0,
          boxShadow: [
            "0px 0px 0px rgba(87, 0, 123, 0.2)",
            "0px 0px 10px rgba(87, 0, 123, 0.5)",
            "0px 0px 0px rgba(87, 0, 123, 0.2)",
          ],
        }}
        whileHover={{ scale: 1.05 }}
        className="font-raleway bg-[#188bff] text-white bottom-[30px] md:bottom-[50px] px-5 py-2 rounded-lg text-base font-medium transition-transform absolute md:left-[150px] left-30 transform -translate-x-1/2 z-20"
        onClick={() => navigate("/services")}
        style={{ width: "200px" }}
      >
        {t("get_started")}
      </motion.button>

      {/* 📢 Advertisement */}
      <AnimatePresence>
        {showAd && ad && (
          <motion.div
            key={ad.id}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute bottom-24 right-5 w-72 shadow-xl rounded-lg overflow-hidden z-30"
          >
            <div className="relative">
              <img
                src={`https://switchiify.net.rw/bonetProject/backend/public/${ad.image}`}
                alt={ad.image}
                className="w-full h-full object-cover"
              />
              {/* <button
                onClick={handleCloseAd}
                className="absolute top-1 right-2 text-black text-xl font-bold bg-gray bg-opacity-50 rounded-full px-2"
              >
                &times;
              </button> */}
            </div>
            <div className="p-3">
              <h3 className="text-lg font-semibold text-white font-poetsen">
                {ad.adv_title}
              </h3>
              <p className="text-sm text-[#f5f5f5] text-4xl font-poetsen">{ad.subtitle}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default FirstHome;
