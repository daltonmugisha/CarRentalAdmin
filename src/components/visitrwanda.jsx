import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Gallery = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const images = [
    { src: "../assets/images/conv.jpg", key: "conv" },
    { src: "../assets/images/k2.webp", key: "k2" },
    { src: "../assets/images/memo.jpg", key: "memo" },
    { src: "../assets/images/k3.jpg", key: "k3" },
    { src: "../assets/images/kiv.jpg", key: "kiv" },
    { src: "../assets/images/vov.jpg", key: "vov" },
    { src: "../assets/images/part1.jpg", key: "part1" },
    { src: "../assets/images/tea.webp", key: "tea" },
    { src: "../assets/images/nyu5.jpg", key: "nyu5" },
    { src: "../assets/images/gis3.jpg", key: "gis3" },
    { src: "../assets/images/huye.JPG", key: "huye" },
    { src: "../assets/images/muhazi.jpg", key: "muhazi" }
  ];

  return (
    <div className="max-w-6xl mx-auto p-5 overflow-auto">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center bg-[#188bff] bg-clip-text text-transparent mb-6">
        <span className="text-gray-700">{t("gallery.title").split(" ")[0]}</span>{" "}
        {t("gallery.title").split(" ").slice(1).join(" ")}
      </h1>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div key={index} className="relative">
            <img src={image.src} alt={t(`gallery.places.${image.key}`)} className="w-full h-40 object-cover rounded-lg" />
            <div className="absolute bottom-2 left-2 bg-[#188bff] bg-opacity-50 text-white text-sm px-2 py-1 rounded">
              {t(`gallery.places.${image.key}`)}
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={() => navigate("/visitrwanda")}
          style={{ borderRadius: "10px" }}
          className="w-50 bg-[#188bff] text-white font-semibold px-6 py-3 shadow-md hover:shadow-lg transition duration-300"
        >
          {t("gallery.button")}
        </button>
      </div>
    </div>
  );
};

export default Gallery;
