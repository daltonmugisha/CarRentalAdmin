import { useState } from "react";
import { FaPhoneAlt, FaTimes } from "react-icons/fa";
import ExecutiveApartments from "./apartments";
import { useTranslation } from "react-i18next";

export default function HotelHospitality() {
  const { t } = useTranslation();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // Get services array from translations with returnObjects:true
  const services = t("hotelHospitality.services", { returnObjects: true });

  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-[#188bff] bg-clip-text text-transparent">
          {t("hotelHospitality.title")}
        </h1>
        <p className="text-lg text-gray-700 inline-block px-4 py-2 rounded-md">
          {t("hotelHospitality.description")}
        </p>
      </div>

      <div className="space-y-10">
        {services.map((service, index) => {
          const imagePath = service.image; // Image path directly from JSON

          console.log(`Service title: "${service.title}", Image path: "${imagePath}"`);

          return (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center bg-white shadow-lg rounded-lg overflow-hidden ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {imagePath ? (
                <img
                  src={imagePath}
                  alt={service.title}
                  className="w-full md:w-1/2 h-64 object-cover"
                />
              ) : (
                <div className="w-full md:w-1/2 h-64 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Image not found</span>
                </div>
              )}

              <div className="p-6 md:w-1/2">
                <h2 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent">
                  {service.title}
                </h2>
                <p className="text-gray-700 mt-2 font-medium">{service.subtitle}</p>
                <p className="text-gray-600 mt-4">{service.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <ExecutiveApartments />

      <div className="text-center mt-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-[#188bff] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-80 transition flex items-center justify-center gap-2"
          >
            <FaPhoneAlt /> {t("hotelHospitality.contactButton")}
          </button>
          <a
            href="https://wa.me/YOUR_WHATSAPP_NUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-[#139320] shadow-md hover:opacity-80 transition flex items-center justify-center border border-gray-300"
          >
            <img
              src="../assets/images/white.png"
              alt="WhatsApp"
              className="h-6 w-6 mr-2"
            />
            {t("hotelHospitality.quickContact")}
          </a>
        </div>
      </div>

      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
            <button
              onClick={() => setIsPopupOpen(false)}
              className="absolute top-2 right-2 text-gray-700 hover:text-gray-900"
            >
              <FaTimes className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent mb-4">
              {t("hotelHospitality.popup.title")}
            </h2>
            <p className="text-[15px] mb-4 text-gray-500">
              {t("hotelHospitality.popup.subtitle")}
            </p>
            <input
              type="text"
              placeholder={t("hotelHospitality.popup.fullNames")}
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3"
            />
            <input
              type="email"
              placeholder={t("hotelHospitality.popup.email")}
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3"
            />
            <input
              type="text"
              placeholder={t("hotelHospitality.popup.contactNumber")}
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3"
            />
            <textarea
              placeholder={t("hotelHospitality.popup.description")}
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3"
              rows="4"
            ></textarea>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setIsPopupOpen(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500"
              >
                {t("hotelHospitality.popup.cancel")}
              </button>
              <button className="px-4 py-2 bg-[#188bff] text-white rounded-md hover:opacity-80">
                {t("hotelHospitality.popup.submit")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
