import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const AdvertisementPopup = () => {
  const [ads, setAds] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAd, setShowAd] = useState(false);

  useEffect(() => {
    axios
      .get("https://switchiify.net.rw/bonetProject/backend/public/advertisements")
      .then((res) => setAds(res.data))
      .catch((err) => console.error("Ad fetch error:", err));
  }, []);

  useEffect(() => {
    if (ads.length === 0) return;

    const showTimer = setTimeout(() => setShowAd(true), 10000); // First ad after 10s

    return () => clearTimeout(showTimer);
  }, [ads]);

  useEffect(() => {
    if (!showAd || ads.length <= 1) return;

    const rotateTimer = setInterval(() => {
      setShowAd(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % ads.length);
        setShowAd(true);
      }, 1000); // Delay before showing next ad
    }, 10000); // Rotate every 8s

    return () => clearInterval(rotateTimer);
  }, [showAd, ads]);

  const handleClose = () => setShowAd(false);

  const ad = ads[currentIndex];

  return (
    <AnimatePresence>
      {showAd && ad && (
        <motion.div
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed bottom-24 right-5 w-72 bg-white shadow-xl rounded-lg overflow-hidden z-[9998]"
        >
          <div className="relative">
            <img
              src={`https://switchiify.net.rw/bonetProject/backend/public/${ad.image}`}
              alt={ad.image}
              className="w-full h-40 object-cover"
            />
            <button
              onClick={handleClose}
              className="absolute top-1 right-2 text-white text-xl font-bold bg-black bg-opacity-50 rounded-full px-2"
            >
              &times;
            </button>
          </div>
          <div className="p-3">
            <h3 className="text-lg font-semibold text-gray-800">
              {ad.adv_title}
            </h3>
            <p className="text-sm text-gray-600">{ad.subtitle}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AdvertisementPopup;
