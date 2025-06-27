import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import {
  Form,
  Input,
  Select,
  Button,
  Typography,
  Row,
  Col,
  Card,
} from "antd";
import "react-toastify/dist/ReactToastify.css";

const { Title, Paragraph } = Typography;
const { Option } = Select;

const ContactUs = () => {
  const { t } = useTranslation();
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    try {
      const response = await axios.post(
        "https://switchiify.net.rw/bonetProject/backend/public/comments",
        values
      );

      if (response.data.id) {
        toast.success("Message sent! We’ll get back to you shortly.");
        form.resetFields();
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting comment:", error);
      toast.error("Submission failed. Try again later.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="w-full flex flex-col lg:flex-row items-center justify-center p-6 sm:p-8 bg-white min-h-screen"
    >
      {/* FORM SECTION */}
      <div className="w-full lg:w-1/2 px-4 sm:px-6 lg:px-12">
        <Card
          title={
            <Title level={3} className="!mb-0">
              {t("contact.form.title", { defaultValue: "Contact Us" })}
            </Title>
          }
          bordered={false}
          className="shadow-md"
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            requiredMark={false}
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="Full name"
                  name="name"
                  rules={[{ required: true, message: "Please enter your name" }]}
                >
                  <Input placeholder="Full name" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    { required: true, message: "Please enter your email" },
                    { type: "email", message: "Enter a valid email" },
                  ]}
                >
                  <Input placeholder="Email" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="Phone number"
                  name="phone_number"
                  rules={[
                    { required: true, message: "Please enter your phone number" },
                  ]}
                >
                  <Input placeholder="Phone number" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="WhatsApp number" name="whatsapp_number">
                  <Input placeholder="WhatsApp number" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label="Inquiry type"
              name="inquiry_type"
              rules={[
                { required: true, message: "Please select an inquiry type" },
              ]}
            >
              <Select placeholder="Select inquiry type">
                <Option value="hotel">
                  {t("contact.form.inquiryOptions.hotel")}
                </Option>
                <Option value="department">
                  {t("contact.form.inquiryOptions.department")}
                </Option>
                <Option value="transport">
                  {t("contact.form.inquiryOptions.transport")}
                </Option>
                <Option value="businessSetup">
                  {t("contact.form.inquiryOptions.businessSetup")}
                </Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Message"
              name="message"
              rules={[{ required: true, message: "Please enter your message" }]}
            >
              <Input.TextArea
                placeholder="Write your message"
                rows={4}
              />
            </Form.Item>

            <Form.Item>
              <Button
               
                htmlType="submit"
                className="bg-[#188bff] border-[#188bff]"
                block
              >
                {t("contact.form.submitButton")}
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>

      {/* CONTACT INFO SECTION */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-12 mt-8 lg:mt-0">
        <Title level={2}>
          <span className="text-gray-700">{t("contactInfo.title.part1")}</span>{" "}
          <span style={{ color: "#188bff" }}>{t("contactInfo.title.part2")}</span>
        </Title>

        <Paragraph className="text-gray-600 max-w-md">
          {t("contactInfo.description")}
        </Paragraph>

        <Button
          onClick={() => window.open("https://wa.me/250794377409", "_blank")}
          className="mt-6"
          shape="round"
          style={{
            borderColor: "#25D366",
            color: "#25D366",
          }}
        >
          <img
            src="../assets/images/whatsapp.png"
            alt="Chat"
            className="w-5 h-5 mr-2"
          />
          {t("contactInfo.chatButton")}
        </Button>

        <div className="mt-4 text-gray-700 text-sm space-y-2">
          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-[#80cefd]" />
            <span>
              {t("contactInfo.callWhatsApp")}:{" "}
              <a href="tel:+250XXXXXX" className="font-semibold">
                +250 XXXX XXXX
              </a>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <FaEnvelope className="text-[#80cefd]" />
            <span>
              {t("contactInfo.email")}:{" "}
              <a href="mailto:example@email.com" className="font-semibold">
                example@email.com
              </a>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-[#80cefd]" />
            <span>{t("contactInfo.location")}</span>
          </div>
        </div>

        <ToastContainer />
      </div>
    </motion.div>
  );
};

export default ContactUs;
