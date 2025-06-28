import axios from "axios";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaPhoneAlt, FaTimes } from "react-icons/fa";
import {
  Form,
  Input,
  Button,
  Typography,
  notification,
} from "antd";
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
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    try {
      const res = await axios.post(
        "https://switchiify.net.rw/bonetProject/backend/public/consulting",
        values
      );

      if (res.status === 200 || res.status === 201) {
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
    <div className="min-h-screen bg-gray-100 p-8">
      <ToastContainer />
      <Typography.Title
        level={2}
        className="text-center text-transparent bg-clip-text bg-[#188bff] mb-10"
        style={{ backgroundImage: "linear-gradient(to right, #188bff, #4fc3f7)", WebkitBackgroundClip: "text", color: "transparent" }}
      >
        Business Consulting
      </Typography.Title>
      <div className="text-center mt-5 mb-10">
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
              <h3 className="text-2xl font-semibold text-[#188bff]">
                {service.title}
              </h3>
              <p className="text-lg font-medium text-gray-700 mt-1">{service.subtitle}</p>
              <p className="text-gray-600 mt-3">{service.description}</p>
            </div>
          </div>
        ))}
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

            <Typography.Title level={4} className="text-[#188bff]">
              Business Consulting
            </Typography.Title>
            <p className="text-sm text-gray-500 mb-4">
              Fill out this form and we’ll reach out shortly
            </p>

            <Form
              layout="vertical"
              form={form}
              onFinish={handleSubmit}
            >
              <Form.Item
                label="Full Names"
                name="fullnames"
                rules={[{ required: true, message: "Please enter your full name" }]}
              >
                <Input placeholder="Full Names" />
              </Form.Item>

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Please enter your email" },
                  { type: "email", message: "Enter a valid email address" },
                ]}
              >
                <Input placeholder="Email Address" />
              </Form.Item>

              <Form.Item
                label="Phone Number"
                name="phone_number"
                rules={[{ required: true, message: "Please enter your contact number" }]}
              >
                <Input placeholder="Contact Number" />
              </Form.Item>

              <Form.Item
                label="Service Description"
                name="service_description"
                rules={[{ required: true, message: "Please describe the service you need" }]}
              >
                <Input.TextArea
                  rows={4}
                  placeholder="Describe the service you need"
                />
              </Form.Item>

              <div className="flex justify-end gap-3">
                <Button onClick={() => setIsPopupOpen(false)}>
                  Cancel
                </Button>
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
