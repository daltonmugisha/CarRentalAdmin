import { useState } from "react";
import { FaPhoneAlt, FaTimes } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import { Form, Input, Button, Typography } from "antd";
import "react-toastify/dist/ReactToastify.css";

const investmentServices = [
  {
    title: "Business Registration Assistance",
    subtitle: "Fast company setup with RDB.",
    description:
      "We provide guidance on company registration with RDB, ensuring legal compliance and a smooth setup, often completed within six hours.",
    image: "../assets/images/rdb.jpg",
  },
  {
    title: "Investment Certificate",
    subtitle: "Access incentives and benefits for investors.",
    description:
      "We assist businesses in obtaining an Investment Certificate, granting access to tax incentives, exemptions, and government support, enhancing credibility and investment opportunities.",
    image: "../assets/images/cert.jpg",
  },
  {
    title: "Taxpayer Identification Number (TIN) Registration",
    subtitle: "Required for legal operations.",
    description:
      "We help businesses acquire a TIN from RRA, essential for tax compliance and legal operations, including transactions and property ownership.",
    image: "../assets/images/rra.jpg",
  },
  {
    title: "Trade License (Patente)",
    subtitle: "Business operating license from local authorities.",
    description:
      "A Trade License is mandatory for businesses in Rwanda. We assist in obtaining and renewing it to ensure compliance and avoid penalties.",
    image: "../assets/images/rra1.jpg",
  },
  {
    title: "Sector-Specific Licenses",
    subtitle: "Required for specialized industries.",
    description:
      "We facilitate licensing for various industries, including construction, tourism, finance, healthcare, import/export, and logistics, ensuring full regulatory compliance.",
    image: "../assets/images/rdb2.jpg",
  },
  {
    title: "Work & Residency Permits in Rwanda",
    subtitle: "Essential guidelines for foreign investors and employees.",
    description:
      "We assist foreign investors and employees in obtaining work and residency permits through Rwanda’s streamlined process, ensuring smooth legal entry and stay.",
    image: "../assets/images/kg6.jpg",
  },
];

export default function InvestmentBusinessSetup() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    try {
      const res = await fetch(
        "https://switchiify.net.rw/bonetProject/backend/public/investments",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        }
      );

      if (res.ok) {
        toast.success("Submitted successfully!");
        form.resetFields();
        setIsPopupOpen(false);
      } else {
        toast.error("Submission failed. Try again!");
      }
    } catch (err) {
      toast.error("Server error. Please try again later.");
    }
  };

  return (
    <div className="p-6 max-w-full mx-auto bg-gray-50 min-h-screen">
      <ToastContainer />
      <Typography.Title
        level={2}
        className="text-center text-transparent bg-clip-text bg-[#188bff] mb-8"
        style={{
          backgroundImage: "linear-gradient(to right, #188bff, #4fc3f7)",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        Investment & Business Setup
      </Typography.Title>

      <div className="flex justify-center mt-5 mb-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-[#188bff] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-80 flex items-center gap-2"
          >
            <FaPhoneAlt /> Need help starting or expanding your business?
          </button>
          <a
            href="https://wa.me/YOUR_WHATSAPP_NUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#139320] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-80 flex items-center gap-2"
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

      <div className="space-y-6 max-w-7xl mx-auto">
        {investmentServices.map((service, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-6 flex flex-col md:flex-row w-full"
          >
            {index % 2 === 0 ? (
              <>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full md:w-1/3 h-60 object-cover rounded-md"
                />
                <div className="md:ml-6 mt-4 md:mt-0 flex-1">
                  <h3 className="text-2xl font-semibold text-[#188bff]">
                    {service.title}
                  </h3>
                  <p className="text-gray-700 mt-2">{service.description}</p>
                </div>
              </>
            ) : (
              <>
                <div className="md:mr-6 mt-4 md:mt-0 flex-1">
                  <h3 className="text-2xl font-semibold text-[#188bff]">
                    {service.title}
                  </h3>
                  <p className="text-gray-700 mt-2">{service.description}</p>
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

      {/* Popup Form Modal */}
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-start sm:items-center justify-center p-4 pt-8 sm:pt-0 overflow-auto">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md relative mt-4 sm:mt-0 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsPopupOpen(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-black"
            >
              <FaTimes className="w-5 h-5" />
            </button>

            <Typography.Title level={4} className="text-[#188bff] mb-2">
              Investment & Business Setup
            </Typography.Title>
            <p className="text-sm text-gray-500 mb-4">
              Fill out this form, and we’ll reach out shortly
            </p>

            <Form layout="vertical" form={form} onFinish={handleSubmit}>
              <Form.Item
                label="Full Names"
                name="fullnames"
                rules={[{ required: true, message: "Please enter your name" }]}
              >
                <Input placeholder="Full Names" />
              </Form.Item>

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Please enter your email" },
                  { type: "email", message: "Invalid email address" },
                ]}
              >
                <Input placeholder="Email" />
              </Form.Item>

              <Form.Item
                label="Phone Number"
                name="phone_number"
                rules={[{ required: true, message: "Please enter your contact number" }]}
              >
                <Input placeholder="Phone Number" />
              </Form.Item>

              <Form.Item
                label="Service Description"
                name="service_description"
                rules={[{ required: true, message: "Please describe the service" }]}
              >
                <Input.TextArea
                  placeholder="Write the full description of the service you want"
                  rows={4}
                />
              </Form.Item>

              <div className="flex justify-end gap-3">
                <Button onClick={() => setIsPopupOpen(false)}>Cancel</Button>
                <Button type="primary" htmlType="submit" className="bg-[#188bff]">
                  Submit
                </Button>
              </div>
            </Form>
          </div>
        </div>
      )}
    </div>
  );
}
