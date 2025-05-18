import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaPhoneAlt, FaTimes } from "react-icons/fa";

export default function InvestmentBusinessSetup() {
  const { t } = useTranslation();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const investment = t("investment", { returnObjects: true });
  // investment will have { title: string, services: array }

  return (
    <div className="p-6 max-w-full mx-auto">
      <h2 className="text-3xl font-bold bg-[#188bff] bg-clip-text text-transparent text-center mb-6">
        {investment.title}
      </h2>
      <div className="space-y-6">
        {investment.services.map((service, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-6 flex flex-col md:flex-row w-full mx-auto"
          >
            {index % 2 === 0 ? (
              <>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full md:w-1/3 h-60 object-cover rounded-md"
                />
                <div className="md:ml-6 mt-4 md:mt-0 flex-1">
                  <h3 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent">
                    {service.title}
                  </h3>
                  <p className="text-gray-700 mt-2">{service.description}</p>
                  {service.keyPoints && (
                    <ul className="list-disc ml-6 mt-2 text-gray-700">
                      {service.keyPoints.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="md:mr-6 mt-4 md:mt-0 flex-1">
                  <h3 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent">
                    {service.title}
                  </h3>
                  <p className="text-gray-700 mt-2">{service.description}</p>
                  {service.keyPoints && (
                    <ul className="list-disc ml-6 mt-2 text-gray-700">
                      {service.keyPoints.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full md:w-1/3 h-60 object-cover rounded-md"
                />
              </>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-[#188bff] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-80 transition flex items-center justify-center gap-2"
          >
            <FaPhoneAlt /> {t("investment.buttonHelp") || "Need help starting or expanding your business? Let’s talk!"}
          </button>
          <a
            href="https://wa.me/YOUR_WHATSAPP_NUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-[#139320] shadow-md hover:opacity-80 transition flex items-center justify-center border border-gray-300"
          >
            <img
              src="/assets/images/white.png"
              alt="WhatsApp"
              className="h-6 w-6 mr-2"
            />{" "}
            Quick Contact
          </a>
        </div>
      </div>

      {isPopupOpen && (
        <div className="fixed  inset-0 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
            <button
              onClick={() => setIsPopupOpen(false)}
              className="absolute top-2 right-2 text-gray-700 hover:text-gray-900"
            >
              <FaTimes className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent mb-4">
              {investment.title}
            </h2>
            <p className="text-[15px] mb-4 text-gray-500">
              {t("investment.formDescription") || "Fill out this form, and we will reach out to you in no time"}
            </p>
            <input
              type="text"
              placeholder={t("investment.formFullName") || "Full Names"}
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3"
            />
            <input
              type="email"
              placeholder={t("investment.formEmail") || "Email"}
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3"
            />
            <input
              type="text"
              placeholder={t("investment.formContact") || "Contact Number"}
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3"
            />
            <textarea
              placeholder={t("investment.formDescriptionPlaceholder") || "Write the full description of the service you want"}
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3"
              rows="4"
            ></textarea>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setIsPopupOpen(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500"
              >
                {t("investment.formCancel") || "Cancel"}
              </button>
              <button className="px-4 py-2 bg-[#188bff] text-white rounded-md hover:opacity-80">
                {t("investment.formSubmit") || "Submit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
