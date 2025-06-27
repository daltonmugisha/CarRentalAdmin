import { useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";
import {
  Modal,
  Form,
  Input,
  Button,
  Typography,
  Row,
  Col,
  Image,
  Space,
} from "antd";

const { Title, Paragraph } = Typography;

const hrServices = [
  {
    image: "../assets/images/talent.jpg",
    title: "Recruitment & Talent Acquisition",
    subtitle: "Find the right people for your business.",
    description:
      "We help you source, screen, and select the best talent to drive your business forward with our expert recruitment strategies. Our dedicated team ensures you get the best match for your company culture and needs.",
  },
  {
    image: "../assets/images/compliance.png",
    title: "HR Policies & Compliance",
    subtitle: "Develop contracts, policies, and employee handbooks.",
    description:
      "Our HR compliance services ensure that your company operates within legal frameworks, keeping your employees and business protected. We create custom policies that align with your business goals and local labor laws.",
  },
  {
    image: "../assets/images/tra.jpeg",
    title: "Employee Training & Development",
    subtitle: "Improve skills and productivity.",
    description:
      "Boost employee performance with our structured training programs designed to enhance skills and overall productivity. Our expert-led training covers soft skills, technical abilities, and leadership development.",
  },
  {
    image: "../assets/images/pay.png",
    title: "Payroll & Administrative Solutions",
    subtitle: "Ensure smooth operations.",
    description:
      "We offer payroll management and administrative support, ensuring timely salary processing and compliance with financial regulations. Our seamless solutions help businesses focus on their core operations.",
  },
];

export default function HRAdminSupport() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const openModal = () => setIsModalVisible(true);
  const closeModal = () => setIsModalVisible(false);

  const onFinish = async (values) => {
    try {
      const response = await axios.post(
        "http://switchiify.net.rw/bonetProject/backend/public/hrsupport",
        values
      );
      if (response.status === 200 || response.status === 201) {
        toast.success("Request submitted successfully!");
        form.resetFields();
        closeModal();
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to submit. Try again later.");
    }
  };

  return (
    <div className="min-h-screen px-4 sm:px-6 md:px-16 py-10 bg-white flex flex-col items-center w-full max-w-7xl mx-auto">
      <ToastContainer />
      <Title
        level={1}
        style={{
          background: "linear-gradient(to right, #188bff, #4fc3f7)",
          WebkitBackgroundClip: "text",
          color: "transparent",
          textAlign: "center",
          marginBottom: 48,
        }}
      >
        HR & Administrative Support
      </Title>

      <Row gutter={[24, 24]} className="w-full">
        {hrServices.map((service, index) => (
          <Col xs={24} md={12} key={index}>
            <div
              className={`bg-white shadow-xl rounded-lg p-6 flex flex-col md:flex-row items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
              style={{ minHeight: 180 }}
            >
              <Image
                src={service.image}
                alt={service.title}
                width={160}
                height={120}
                style={{ objectFit: "cover", borderRadius: 8 }}
                preview={false}
              />
              <div className="md:mx-6 mt-4 md:mt-0 flex-1">
                <Title level={4} style={{ color: "#188bff", marginBottom: 8 }}>
                  {service.title}
                </Title>
                <Paragraph strong style={{ marginBottom: 6 }}>
                  {service.subtitle}
                </Paragraph>
                <Paragraph style={{ lineHeight: 1.5 }}>{service.description}</Paragraph>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      <Space direction="vertical" size="middle" style={{ marginTop: 48, width: "100%", textAlign: "center" }}>
        <Button
          type="primary"
          icon={<FaPhoneAlt />}
          size="large"
          onClick={openModal}
          style={{ backgroundColor: "#188bff", borderColor: "#188bff" }}
        >
          Need HR & Admin Support? Contact Us
        </Button>

        <a
          href="https://wa.me/YOUR_WHATSAPP_NUMBER"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#139320] text-white shadow-lg hover:opacity-90"
          style={{ gap: 8 }}
        >
          <img
            src="../assets/images/white.png"
            alt="WhatsApp"
            className="h-6 w-6"
            style={{ marginRight: 8 }}
          />
          Quick Contact
        </a>
      </Space>

      <Modal
        title="HR & Administrative Support"
        visible={isModalVisible}
        onCancel={closeModal}
        footer={null}
        destroyOnClose
        width={480}
      >
        <p style={{ color: "#555", marginBottom: 24 }}>
          Fill out this form, and we will reach out to you shortly.
        </p>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark={false}
          initialValues={{
            fullnames: "",
            email: "",
            phone_number: "",
            service_description: "",
          }}
          autoComplete="off"
        >
          <Form.Item
            label="Full Names"
            name="fullnames"
            rules={[{ required: true, message: "Please enter your full names" }]}
          >
            <Input placeholder="Full Names" size="large" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="Email" size="large" />
          </Form.Item>

          <Form.Item
            label="Phone Number"
            name="phone_number"
            rules={[{ required: true, message: "Please enter your phone number" }]}
          >
            <Input placeholder="Phone Number" size="large" />
          </Form.Item>

          <Form.Item
            label="Service Description"
            name="service_description"
            rules={[{ required: true, message: "Please describe your request" }]}
          >
            <Input.TextArea
              placeholder="Write the full description of the service you want"
              rows={4}
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
              <Button onClick={closeModal} size="large">
                Cancel
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                style={{ backgroundColor: "#188bff", borderColor: "#188bff" }}
              >
                Submit
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
