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

    const showTimer = setTimeout(() => setShowAd(true), 8000); 

    return () => clearTimeout(showTimer);
  }, [ads]);

  useEffect(() => {
    if (!showAd || ads.length <= 1) return;

    const rotateTimer = setInterval(() => {
      setShowAd(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % ads.length);
        setShowAd(true);
      }, 800); 
    }, 9000); 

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
           
          </div>
          <div className="p-3">
            <h3 className="text-lg font-bold text-boogalo text-gray-800">
              {ad.adv_title}
            </h3>
            <p className="text-sm  text-4xl text-Inder text-gray-600">{ad.subtitle}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AdvertisementPopup;
