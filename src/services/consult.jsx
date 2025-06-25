import axios from "axios";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaPhoneAlt, FaTimes } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const services = [
  {
    title: "Business Plan Development",
    subtitle: "For startups, funding applications, and expansions.",
    description:
      "We create comprehensive business plans tailored to your needs...",
    image: "../assets/images/dev.webp",
    align: "left",
  },
  {
    title: "Project Planning & Management",
    subtitle: "Structuring, budgeting, and execution.",
    description:
      "Our experts help structure and manage your projects effectively...",
    image: "../assets/images/ff.jpg",
    align: "right",
  },
  {
    title: "Financial Advisory & Risk Management",
    subtitle: "Investment strategies, cost reduction, and profitability analysis.",
    description:
      "We provide insightful financial advisory services...",
    image: "../assets/images/rr.webp",
    align: "left",
  },
  {
    title: "Auditing & Compliance Support",
    subtitle: "Guidance in finding reputable auditors and ensuring regulatory compliance.",
    description:
      "We assist in navigating auditing processes, ensuring full regulatory compliance...",
    image: "../assets/images/audit.jpg",
    align: "right",
  },
];

export default function BusinessConsulting() {
  const { t } = useTranslation();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullnames: "",
    email: "",
    phone_number: "",
    service_description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const { fullnames, email, phone_number, service_description } = formData;
    if (!fullnames || !email || !phone_number || !service_description) {
      toast.error("Please fill out all fields.");
      return;
    }

    try {
      const res = await axios.post(
        "https://switchiify.net.rw/bonetProject/backend/public/consulting",
        formData
      );

      if (res.status === 200 || res.status === 201) {
        toast.success("Submitted successfully!");
        setFormData({
          fullnames: "",
          email: "",
          phone_number: "",
          service_description: "",
        });
        setIsPopupOpen(false);
      } else {
        toast.error("Submission failed. Try again!");
      }
    } catch (err) {
      toast.error("Server error. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h2 className="text-4xl font-bold bg-[#188bff] bg-clip-text text-transparent text-center mb-10">
        Business Consulting
      </h2>

      <div className="grid gap-10 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row ${
              service.align === "right" ? "md:flex-row-reverse" : ""
            } bg-white p-6 rounded-2xl shadow-md`}
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full md:w-2/5 object-cover rounded-xl"
            />
            <div className="md:ml-6 flex-1 mt-4 md:mt-0">
              <h3 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent">
                {service.title}
              </h3>
              <p className="text-lg font-medium text-gray-700 mt-1">{service.subtitle}</p>
              <p className="text-gray-600 mt-3">{service.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-[#188bff] text-white px-6 py-3 rounded-lg shadow hover:opacity-90 flex items-center gap-2"
          >
            <FaPhoneAlt /> Want expert business guidance? Schedule a consultation!
          </button>
          <a
            href="https://wa.me/YOUR_WHATSAPP_NUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#139320] text-white px-6 py-3 rounded-lg shadow hover:opacity-90 flex items-center gap-2"
          >
            <img
              src="../assets/images/white.png"
              alt="WhatsApp"
              className="h-6 w-6"
            />
            Quick Contact
          </a>
        </div>
      </div>

      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md relative">
            <button
              onClick={() => setIsPopupOpen(false)}
              className="absolute top-3 right-3 text-gray-600 hover:text-black"
            >
              <FaTimes className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-bold bg-[#188bff] bg-clip-text text-transparent mb-4">
              Business Consulting
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Fill out this form and we’ll reach out shortly
            </p>

            <input
              type="text"
              name="fullnames"
              placeholder="Full Names"
              value={formData.fullnames}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded mb-3 text-gray-700"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded mb-3 text-gray-700"
            />
            <input
              type="text"
              name="phone_number"
              placeholder="Contact Number"
              value={formData.phone_number}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded mb-3 text-gray-700"
            />
            <textarea
              name="service_description"
              placeholder="Describe the service you need"
              value={formData.service_description}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded mb-4 text-gray-700"
              rows="4"
            ></textarea>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsPopupOpen(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="bg-[#188bff] text-white px-4 py-2 rounded hover:opacity-90"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

<ToastContainer />
    </div>
  );
}
