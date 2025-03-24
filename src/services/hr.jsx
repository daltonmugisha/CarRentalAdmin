import { FaPhoneAlt } from "react-icons/fa";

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
  return (
    <div className="min-h-screen px-4 sm:px-6 md:px-16 py-10 bg-gray-100 flex flex-col items-center w-full">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-8 text-center w-full">
        HR & Administrative Support
      </h1>
      <div className="w-full grid gap-6">
        {hrServices.map((service, index) => (
          <div key={index} className={`bg-white shadow-xl rounded-lg p-6 flex flex-col md:flex-row ${index % 2 === 1 ? 'md:flex-row-reverse' : ''} w-full`}>
            <img src={service.image} alt={service.title} className="w-full md:w-1/2 h-48 object-cover rounded-md" />
            <div className="md:w-1/2 p-4 flex flex-col justify-center">
              <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">{service.title}</h2>
              <p className="text-gray-700 mt-2">{service.subtitle}</p>
              <p className="text-gray-700 mt-2">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col mt-10 md:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-gradient-to-r from-[#57007B] to-[#F76680] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-80 transition flex items-center justify-center gap-2"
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
    </div>
  );
}
