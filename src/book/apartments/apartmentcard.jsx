// src/book/ApartmentCard.jsx
import React, { useState } from "react";
import {
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  DatePicker,
} from "antd";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import dayjs from "dayjs";
import AccommodationForm from "../../book/custom/CustomCard";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import axios from "axios";

const { Option } = Select;
const { RangePicker } = DatePicker;

const sampleApartments = [
  { name: "Norrsken Kigali Apartment", image: "image/millenium.jpg", price: 100, location: "Norrsken Hub, Kigali" },
  { name: "Vision City Apartments", image: "image/city.jpg", price: 120, location: "Gaculiro, Kigali" },
  { name: "Kigali Heights Residence", image: "image/classic.jpg", price: 150, location: "Kimihurura, Kigali" },
  { name: "Ubumwe Grande Apartments", image: "image/5.jpg", price: 140, location: "CBD, Kigali" },
  { name: "Green Hills Apartments", image: "image/millenium.jpg", price: 110, location: "Gisozi, Kigali" },
  { name: "Palm Garden Villas", image: "image/amazing.jpg", price: 125, location: "Kimironko, Kigali" },
  { name: "Kabeza Airport Apartments", image: "image/ituze.jpg", price: 85, location: "Kabeza, Kigali" },
];

const ApartmentCard = () => {
  const [selectedApartment, setSelectedApartment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [form] = Form.useForm();
  const [budgetType, setBudgetType] = useState(null);
    const [locationType, setLocationType] = useState(null);

  const handleBookNow = (apartment) => {
    setSelectedApartment(apartment);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedApartment(null);
    form.resetFields();
  };

  const handleBudgetChange = (value) => {
    setBudgetType(value);
    if (value !== "custom") {
      form.setFieldsValue({ custom_budget: undefined });
    }
  };


  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const [checkinDate, checkoutDate] = values.date_range || [];

      const payload = {
        full_name: values.full_name,
        email: values.email,
        phone: values.phone,
        guests: values.guests,
        purpose_of_stay: values.purpose_of_stay,
        location: values.custom_location || values.location,
        transport: values.transport,
        checkin_date: checkinDate?.format("YYYY-MM-DD"),
        checkout_date: checkoutDate?.format("YYYY-MM-DD"),
        room_type: values.room_type,
        budget_range: values.budget_range,
        custom_budget: values.custom_budget || null,
        special_needs: values.special_needs || "",
      };

      await axios.post("https://switchiify.net.rw/bonetProject/backend/public/apartment-requests", payload);

      toast.success("✅ Apartment request submitted!");
      form.resetFields();
      setBudgetType(null);
      setLocationType(null);
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to submit apartment request");
    }
  };

  return (
    <div className="px-4">
      {/* Custom Button */}
     <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 md:p-10 mb-10 shadow-sm">
  <h3 className="text-3xl font-extrabold text-blue-700 mb-4">
    Why Settle for Ordinary, When You Deserve Exceptional?
  </h3>
  
  <p className="text-gray-700 text-lg leading-relaxed mb-6">
    At <strong className="text-blue-600">Bonet Elite Services</strong>, we believe travel is more than movement — 
    it's an experience that should reflect your standards, lifestyle, and goals. Whether you're coming for business, 
    leisure, or a life moment, your accommodation should support who you are and what you value: <strong>comfort</strong>, 
    <strong> class</strong>, <strong>privacy</strong>, and <strong>efficiency</strong>.
  </p>

  <div className="border-t border-blue-200 pt-6 mb-6">
    <h4 className="text-2xl font-semibold text-blue-600 mb-3">What We Do Differently</h4>
    <ul className="list-disc list-inside text-gray-700 text-base leading-loose">
      <li>Premium hotel selection tailored to your request</li>
      <li>Flexibility with check-in/out times and services</li>
      <li>Executive transport and airport pickup on request</li>
      <li>Room setup for business, family, or special occasions</li>
      <li>Personalized assistance every step of the way</li>
    </ul>
  </div>

  <div className="border-t border-blue-200 pt-6 mb-6">
    <h4 className="text-2xl font-semibold text-blue-600 mb-3">How to Book</h4>
    <p className="text-gray-700 text-base leading-relaxed">
      Tell us what you’re looking for — hotel type, location, preferences — and we’ll come back to
      you with a customized proposal that matches your standards.
      <br />
      <strong className="text-blue-600">Click the "Book Hotel Accommodation" button to get started.</strong>
    </p>
  </div>

  <div className="flex justify-end">
    <button
      onClick={() => setShowCustomModal(true)}
      className="bg-gradient-to-r from-blue-600 to-sky-500 text-white px-6 py-3 rounded-lg shadow-md font-semibold hover:from-blue-700 hover:to-sky-600 transition-all duration-300"
    >
      Book Appartment Accommodation
    </button>
  </div>
</div>


      {/* Apartment Cards */}
      <Row gutter={[16, 16]}>
        {sampleApartments.map((apartment, index) => (
          <Col xs={24} sm={12} md={12} lg={8} key={index}>
            <Card
              hoverable
              cover={
                <img
                  alt={apartment.name}
                  src={apartment.image}
                  className="h-60 object-cover w-full"
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/300x200?text=Apartment+Image")
                  }
                />
              }
              className="shadow-md rounded-md"
            >
              <h1 className="text-lg font-semibold text-blue-600">
                {apartment.name}
              </h1>
              <p className="text-sm text-gray-600">{apartment.location}</p>
              <p className="text-blue-600 font-bold mt-1">
                {/* ${apartment.price} USD */}
              </p>
              <Button
                className="mt-3 w-full bg-blue-500 hover:bg-blue-600"
                onClick={() => handleBookNow(apartment)}
              >
                Book Now
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Booking Modal */}
      <Modal
        title={`Booking for ${selectedApartment?.name}`}
        open={showModal}
        onCancel={closeModal}  
        footer={null}
        destroyOnClose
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
                          onChange={(value) => {
                            setLocationType(value);
                            if (value !== "other") {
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
                        <Input prefix={<EnvironmentOutlined />} placeholder="e.g., Kigali, Gasabo" />
                      </Form.Item>
                    </Col>
        
                    <Col xs={24} sm={12}>
                      <Form.Item
                        label="Stay Dates"
                        name="date_range"
                        rules={[{ required: true }]}
                      >
                        <RangePicker className="w-full" suffixIcon={<CalendarOutlined />} />
                      </Form.Item>
                    </Col>
                  </Row>
        
                  <Row gutter={[16, 16]}>
                    <Col xs={24} sm={12}>
                      <Form.Item
                        label="Room Type"
                        name="room_type"
                        rules={[{ required: true }]}
                      >
                        <Select placeholder="Select room type">
                          <Option value="executive">Executive Room</Option>
                          <Option value="deluxe">Deluxe Room</Option>
                          <Option value="penthouse">Penthouse Suite</Option>
                          <Option value="villa">Private Villa</Option>
                        </Select>
                      </Form.Item>
                    </Col>
        
                    <Col xs={24} sm={12}>
                      <Form.Item
                        label="Budget (Per Night)"
                        name="budget_range"
                        rules={[{ required: true }]}
                      >
                        <Select placeholder="Select budget" onChange={handleBudgetChange}>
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
                          <Input placeholder="Enter custom budget $" type="number" />
                        </Form.Item>
                      )}
                    </Col>
                  </Row>
        
                  <Row gutter={[16, 16]}>
                    <Col xs={24}>
                      <Form.Item
                        label="Special Needs or Notes"
                        name="special_needs"
                      >
                        <Input.TextArea rows={3} placeholder="Write anything important..." />
                      </Form.Item>
                    </Col>
                  </Row>
        
                  <Row>
                    <Col span={24} className="text-center mt-4">
                      <Button
                        type="primary"
                        htmlType="submit"
                        size="large"
                        onClick={handleSubmit}
                        className="px-10 rounded-full bg-gradient-to-r from-blue-600 to-green-500"
                      >
                        Submit Request
                      </Button>
                    </Col>
                  </Row>
                </Form>
      </Modal>

      {/* Custom Modal with Form */}
      <Modal
        title="Custom Accommodation Request"
        open={showCustomModal}
        onCancel={() => setShowCustomModal(false)}
        footer={null}
        destroyOnClose
      >
        <AccommodationForm />
      </Modal>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default ApartmentCard;
