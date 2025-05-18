import { useState } from 'react';
import { FaPhoneAlt, FaTimes } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

export default function HRAdminSupport() {
  const { t, i18n } = useTranslation();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const services = t('humanresource.services', { returnObjects: true });
  const contact = t('humanresource.contact', { returnObjects: true });

  return (
    <div className="min-h-screen px-4 sm:px-8 lg:px-16 py-10 bg-white flex flex-col items-center w-full">

      <h1 className="text-4xl font-bold text-[#188bff] mb-10 text-center">
        {t('humanresource.title')}
      </h1>

      <div className="w-full grid gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className={`bg-white shadow-lg rounded-xl overflow-hidden flex flex-col md:flex-row ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full md:w-1/2 h-56 object-cover"
            />
            <div className="p-6 md:w-1/2 flex flex-col justify-center">
              <h2 className="text-2xl font-semibold text-[#188bff]">
                {service.title}
              </h2>
              <p className="text-gray-600 mt-2">{service.subtitle}</p>
              <p className="text-gray-700 mt-4 text-sm">{service.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-12">
        <button
          onClick={() => setIsPopupOpen(true)}
          className="bg-[#188bff] text-white px-6 py-3 rounded-md shadow-lg hover:opacity-90 flex items-center gap-2"
        >
          <FaPhoneAlt /> {contact.buttonHelp}
        </button>
        <a
          href="https://wa.me/YOUR_WHATSAPP_NUMBER"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-md bg-[#139320] text-white shadow-lg hover:opacity-90 flex items-center gap-2"
        >
          <img src="/assets/images/white.png" alt="WhatsApp" className="h-6 w-6" />
          {contact.buttonWhatsApp}
        </a>
      </div>

      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-lg w-full p-6 relative">
            <button
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
              onClick={() => setIsPopupOpen(false)}
            >
              <FaTimes size={22} />
            </button>
            <h3 className="text-2xl font-semibold mb-2 text-center text-[#188bff]">
              {contact.popupTitle}
            </h3>
            <p className="mb-6 text-center text-gray-700">{contact.popupDescription}</p>
            <form className="flex flex-col gap-4">
            <input type="text" placeholder={contact.form.fullNames} className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3" />
            <input type="email" placeholder={contact.form.email} className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3" />
            <input type="text" placeholder={contact.form.contactNumber} className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3" />
            <textarea placeholder={contact.form.description} className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder-gray-400 placeholder:text-[13px] mb-3" rows="4"></textarea>

              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setIsPopupOpen(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500"
                >
                  {contact.form.cancel}
                </button>
                <button
                  type="submit"
                  className="bg-[#188bff] text-white px-5 py-2 rounded-md hover:opacity-90"
                >
                  {contact.form.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
