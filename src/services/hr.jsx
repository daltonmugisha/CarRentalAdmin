import { useState } from 'react';
import { FaPhoneAlt, FaTimes } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import axios from 'axios';
import 'react-toastify/dist/ReactToastify.css';

const hrServices = [
  {
    image: "../assets/images/talent.jpg",
    title: "Recruitment & Talent Acquisition",
    subtitle: "Find the right people for your business.",
    description: "We help you source, screen, and select the best talent to drive your business forward with our expert recruitment strategies. Our dedicated team ensures you get the best match for your company culture and needs."
  },
  {
    image: "../assets/images/compliance.png",
    title: "HR Policies & Compliance",
    subtitle: "Develop contracts, policies, and employee handbooks.",
    description: "Our HR compliance services ensure that your company operates within legal frameworks, keeping your employees and business protected. We create custom policies that align with your business goals and local labor laws."
  },
  {
    image: "../assets/images/tra.jpeg",
    title: "Employee Training & Development",
    subtitle: "Improve skills and productivity.",
    description: "Boost employee performance with our structured training programs designed to enhance skills and overall productivity. Our expert-led training covers soft skills, technical abilities, and leadership development."
  },
  {
    image: "../assets/images/pay.png",
    title: "Payroll & Administrative Solutions",
    subtitle: "Ensure smooth operations.",
    description: "We offer payroll management and administrative support, ensuring timely salary processing and compliance with financial regulations. Our seamless solutions help businesses focus on their core operations."
  }
];

export default function HRAdminSupport() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullnames: '',
    email: '',
    phone_number: '',
    service_description: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async () => {
    const { fullnames, email, phone_number, service_description } = formData;

    if (!fullnames || !email || !phone_number || !service_description) {
      toast.error("Please fill in all fields!");
      return;
    }

    try {
      
      const response = await axios.post("http://localhost:8080/bonetProject/backend/public/hrsupport", formData);

      console.log(response)

      if (response.status === 200 || response.status === 201) {
        toast.success("Request submitted successfully!");
        
        setFormData({
          fullnames: '',
          email: '',
          contact_number: '',
          service_description: ''
        });
        setIsPopupOpen(false);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to submit. Try again later.");
    }
  };

  return (
    <div className="min-h-screen px-4 sm:px-6 md:px-16 py-10 bg-white flex flex-col items-center w-full">
      <ToastContainer />
      <h1 className="text-4xl font-bold bg-[#188bff] bg-clip-text text-transparent mb-8 text-center w-full">
        HR & Administrative Support
      </h1>

      <div className="w-full grid gap-6">
        {hrServices.map((service, index) => (
          <div key={index} className={`bg-white shadow-xl rounded-lg p-6 flex flex-col md:flex-row ${index % 2 === 1 ? 'md:flex-row-reverse' : ''} w-full`}>
            <img src={service.image} alt={service.title} className="w-full md:w-1/2 h-48 object-cover rounded-md" />
            <div className="md:w-1/2 p-4 flex flex-col justify-center">
              <h2 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent">{service.title}</h2>
              <p className="text-gray-700 mt-2">{service.subtitle}</p>
              <p className="text-gray-700 mt-2">{service.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col mt-10 md:flex-row items-center justify-center gap-4">
        <button
          onClick={() => setIsPopupOpen(true)}
          className="bg-[#188bff] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-80 transition flex items-center justify-center gap-2"
        >
          <FaPhoneAlt /> Need reliable HR support? We’re here to help
        </button>
        <a
          href="https://wa.me/YOUR_WHATSAPP_NUMBER"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-lg bg-[#139320] shadow-md hover:opacity-80 transition flex items-center justify-center border border-gray-300"
        >
          <img src="../assets/images/white.png" alt="WhatsApp" className="h-6 w-6 mr-2" />
          Quick Contact
        </a>
      </div>

      {/* Popup Form */}
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
            <button onClick={() => setIsPopupOpen(false)} className="absolute top-2 right-2 text-gray-700 hover:text-gray-900">
              <FaTimes className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent mb-4">HR & Admin Support</h2>
            <p className="text-[15px] mb-4 text-gray-500">Fill out this form, and we will reach out to you in no time</p>

            <input
              type="text"
              name="fullnames"
              value={formData.fullnames}
              onChange={handleChange}
              placeholder="Full Names"
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder:text-[13px] mb-3"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder:text-[13px] mb-3"
            />
            <input
              type="text"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder:text-[13px] mb-3"
            />
            <textarea
              name="service_description"
              value={formData.service_description}
              onChange={handleChange}
              placeholder="Write the full description of the service you want"
              className="w-full p-2 border border-gray-500 rounded-md text-gray-700 placeholder:text-[13px] mb-3"
              rows="4"
            />
            <div className="flex justify-end space-x-2">
              <button onClick={() => setIsPopupOpen(false)} className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500">Cancel</button>
              <button onClick={handleSubmit} className="px-4 py-2 bg-[#188bff] text-white rounded-md hover:opacity-80">Submit</button>
            </div>
          </div>
        </div>
      )}
      <ToastContainer />
    </div>
    
  );
}
