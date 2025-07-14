import React, { useState } from "react";
import {
  Row,
  Col,
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Card,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import dayjs from "dayjs";

const { Option } = Select;
const { RangePicker } = DatePicker;

const AccommodationHotel = () => {
  const [form] = Form.useForm();
  const [budgetType, setBudgetType] = useState(null);
  const [locationType, setLocationType] = useState(null);

  const handleBudgetChange = (value) => {
    setBudgetType(value);
    if (value !== "custom") {
      form.setFieldsValue({ custom_budget: undefined });
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      if (!values.date_range || values.date_range.length !== 2) {
        return toast.error("❌ Please select both check-in and check-out dates.");
      }

      const [checkinDate, checkoutDate] = values.date_range;

      const payload = {
        full_name: values.full_name,
        email: values.email,
        phone: values.phone,
        guests: values.guests,
        purpose_of_stay: values.purpose_of_stay,
        custom_location: values.custom_location || values.location,
        location: values.location,
        checkin_date: dayjs(checkinDate).format("YYYY-MM-DD"),
        checkout_date: dayjs(checkoutDate).format("YYYY-MM-DD"),
        hotel_level: values.hotel_level,
        transport: values.transport,
        budget_range: values.budget_range,
        custom_budget: values.custom_budget || null,
        special_needs: values.special_needs || "",
      };

      console.log(payload);

      await axios.post("https://switchiify.net.rw/bonetProject/backend/public/hotel-requests", payload);

      toast.success("✅ Hotel request submitted!");
      form.resetFields();
      setBudgetType(null);
      setLocationType(null);
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to submit request");
    }
  };

  return (
    <div className="w-full">
      <Card
        title={<h2 className="text-xl text-blue-500 font-semibold">Accommodation Request For Hotel</h2>}
        className="shadow rounded-lg"
      >
        <Form layout="vertical" form={form}>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Full Name"
                name="full_name"
                rules={[{ required: true }]}
              >
                <Input prefix={<UserOutlined />} placeholder="Full Name" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Email"
                name="email"
                rules={[{ required: true, type: "email" }]}
              >
                <Input prefix={<MailOutlined />} placeholder="Email Address" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Phone"
                name="phone"
                rules={[{ required: true }]}
              >
                <Input prefix={<PhoneOutlined />} placeholder="Phone Number" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Guests"
                name="guests"
                rules={[{ required: true }]}
              >
                <Input type="number" min={1} placeholder="e.g. 2" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Purpose of Stay"
                name="purpose_of_stay"
                rules={[{ required: true }]}
              >
                <Select placeholder="Select purpose">
                  <Option value="business">Business Travel</Option>
                  <Option value="honeymoon">Honeymoon / Romantic</Option>
                  <Option value="family">Family Vacation</Option>
                  <Option value="diplomatic">Diplomatic Visit</Option>
                  <Option value="vip_event">VIP Event</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Preferred Location"
                name="preferred_location"
                rules={[{ required: true }]}
              >
                <Select
                  placeholder="Choose location"
                  onChange={(val) => {
                    setLocationType(val);
                    if (val !== "other") {
                      form.setFieldsValue({ custom_location: undefined });
                    }
                  }}
                >
                  <Option value="kcc">Kigali City Center</Option>
                  <Option value="embassy">Embassy Area</Option>
                  <Option value="vision_city">Vision City</Option>
                  <Option value="musanze">Musanze</Option>
                  <Option value="lake_kivu">Lake Kivu</Option>
                  <Option value="other">Other</Option>
                </Select>
              </Form.Item>

              {locationType === "other" && (
                <Form.Item
                  name="custom_location"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="Custom Location" />
                </Form.Item>
              )}
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Location (Province, District)"
                name="location"
                rules={[{ required: true }]}
              >
                <Input
                  prefix={<EnvironmentOutlined />}
                  placeholder="e.g., Kigali, Gasabo"
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Stay Dates"
                name="date_range"
                rules={[{ required: true }]}
              >
                <RangePicker
                  className="w-full"
                  suffixIcon={<CalendarOutlined />}
                  format="YYYY-MM-DD"
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Hotel Level"
                name="hotel_level"
                rules={[{ required: true }]}
              >
                <Select placeholder="Select hotel level">
                  <Option value="3-star">3-Star</Option>
                  <Option value="4-star">4-Star</Option>
                  <Option value="5-star">5-Star</Option>
                  <Option value="luxury">Luxury</Option>
                  <Option value="private_villa">Private Villa</Option>
                </Select>
              </Form.Item>
            </Col>
            <Form.Item
              label="Transport"
              name="transport"
              rules={[{ required: true, message: "Select Transport" }]}
            >
              <Select placeholder="Select Transport">
                <Option value="Executive Sedans – First-Class (VIP)">Executive Sedans – First-Class (VIP)</Option>
                <Option value="Luxury SUVs – First-Class (VIP)">Luxury SUVs – First-Class (VIP)</Option>
                <Option value="Business-Class Sedans – Second-Class (Executive)">Business-Class Sedans – Second-Class (Executive)</Option>
                <Option value="Reliable SUVs – Second-Class (Business & NGO Use)">Reliable SUVs – Second-Class (Business & NGO Use)</Option>
                <Option value="Luxury Vans – VIP Group Transport">Luxury Vans – VIP Group Transport</Option>
              </Select>
            </Form.Item>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Budget (Per Night)"
                name="budget_range"
                rules={[{ required: true }]}
              >
                <Select
                  placeholder="Select budget"
                  onChange={handleBudgetChange}
                >
                  <Option value="150_200">$150 – $200</Option>
                  <Option value="200_400">$200 – $400</Option>
                  <Option value="400_plus">$400+</Option>
                  <Option value="custom">Custom</Option>
                </Select>
              </Form.Item>

              {budgetType === "custom" && (
                <Form.Item
                  name="custom_budget"
                  rules={[
                    { required: true, message: "Enter budget amount" },
                    { pattern: /^\d+$/, message: "Only numbers allowed" },
                  ]}
                >
                  <Input placeholder="Custom Budget $" type="number" />
                </Form.Item>
              )}
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24}>
              <Form.Item label="Special Needs or Notes" name="special_needs">
                <Input.TextArea rows={3} placeholder="Any other info..." />
              </Form.Item>
            </Col>
          </Row>

          {/* ➕ Added Information Section */}
          

          <Row>
            <Col span={24} className="text-center mt-4">
              <Button
                type="primary"
                size="large"
                onClick={handleSubmit}
                className="px-10 rounded-full bg-gradient-to-r from-blue-600 to-green-500"
              >
                Submit Request
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default AccommodationHotel;
