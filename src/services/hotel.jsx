import { useState } from "react";
import { FaPhoneAlt, FaTimes } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import {
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Row,
  Col,
} from "antd";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const { Option } = Select;
const { RangePicker } = DatePicker;

export default function HotelHospitality() {
  const { t } = useTranslation();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("hotel");
  const [form] = Form.useForm();

  const services = t("hotelHospitality.services", { returnObjects: true });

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
        location: values.location,
        checkin_date: checkinDate?.format("YYYY-MM-DD"),
        checkout_date: checkoutDate?.format("YYYY-MM-DD"),
        special_needs: values.special_needs || "",
        ...(selectedService === "hotel"
          ? { hotel_level: values.hotel_level, hotel_custom: values.hotel_custom }
          : { room_type: values.room_type, apartment_custom: values.apartment_custom }),
        budget_range: values.budget_range,
      };

      const url =
        selectedService === "hotel"
          ? "https://switchiify.net.rw/bonetProject/backend/public/hotel-requests"
          : "https://switchiify.net.rw/bonetProject/backend/public/apartment-requests";

      await axios.post(url, payload);
      toast.success("✅ Request submitted!");
      form.resetFields();
      setIsPopupOpen(false);
    } catch (err) {
      console.error(err);
      toast.error("❌ Submission failed");
    }
  };

  return (
    <div className="p-4 max-w-screen-xl mx-auto">
      <ToastContainer position="top-center" />
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-[#188bff] bg-clip-text text-transparent">
          {t("hotelHospitality.title")}
        </h1>
        <p className="text-base text-gray-700 mb-4">{t("hotelHospitality.description")}</p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsPopupOpen(true)}
            className="bg-[#188bff] text-white px-6 py-3 rounded-lg shadow hover:opacity-80 flex items-center gap-2"
          >
            <FaPhoneAlt /> {t("hotelHospitality.contactButton")}
          </button>
          <a
            href="https://wa.me/YOUR_WHATSAPP_NUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-[#139320] text-white rounded-lg shadow hover:opacity-80 flex items-center"
          >
            <img
              src="../assets/images/white.png"
              alt="WhatsApp"
              className="h-6 w-6 mr-2"
            />
            {t("hotelHospitality.quickContact")}
          </a>
        </div>
      </div>

      <div className="space-y-10">
        {services.map((service, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center bg-white shadow-lg rounded-lg overflow-hidden ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {service.image ? (
              <img
                src={service.image}
                alt={service.title}
                className="w-full md:w-1/2 h-64 object-cover"
              />
            ) : (
              <div className="w-full md:w-1/2 h-64 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500">Image not found</span>
              </div>
            )}
            <div className="p-6 md:w-1/2">
              <h2 className="text-2xl font-semibold bg-[#188bff] bg-clip-text text-transparent">
                {service.title}
              </h2>
              <p className="text-gray-700 mt-2 font-medium">{service.subtitle}</p>
              <p className="text-gray-600 mt-4">{service.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Popup Form */}
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/70 flex flex-col items-center justify-center p-4 z-50 overflow-y-auto">
          {/* Main title above popup */}
          <h2 className="text-2xl font-bold text-white mb-4">
             Make Your Accomodation
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
            <button
              onClick={() => setIsPopupOpen(false)}
              className="absolute top-2 right-2 text-gray-700 hover:text-gray-900"
            >
              <FaTimes className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-semibold text-center text-[#188bff] mb-2">
              {t("hotelHospitality.popup.title")}
            </h3>
            <p className="text-sm text-center text-gray-500 mb-4">
              {t("hotelHospitality.popup.subtitle")}
            </p>

            {/* Service Selector on Top */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-600 mb-1">Select Service</label>
              <Select
                className="w-full"
                value={selectedService}
                onChange={setSelectedService}
              >
                <Option value="hotel">Hotel</Option>
                <Option value="apartment">Apartment</Option>
              </Select>
            </div>

            <Form layout="vertical" form={form}>
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item label="Full Name" name="full_name" rules={[{ required: true }]}>
                    <Input placeholder="Enter full name" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item label="Email" name="email" rules={[{ required: true, type: "email" }]}>
                    <Input placeholder="Enter email" />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
                    <Input placeholder="Enter phone" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item label="Guests" name="guests" rules={[{ required: true }]}>
                    <Input type="number" min={1} placeholder="Number of guests" />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item label="Purpose of Stay" name="purpose_of_stay" rules={[{ required: true }]}>
                    <Select placeholder="Select purpose">
                      <Option value="business">Business</Option>
                      <Option value="honeymoon">Honeymoon</Option>
                      <Option value="family">Family</Option>
                      <Option value="diplomatic">Diplomatic</Option>
                      <Option value="vip_event">VIP Event</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item label="Location" name="location" rules={[{ required: true }]}>
                    <Input placeholder="e.g., Kigali" />
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item label="Stay Dates" name="date_range" rules={[{ required: true }]}>
                    <RangePicker className="w-full" />
                  </Form.Item>
                </Col>

                {selectedService === "hotel" && (
                  <>
                    <Col xs={24} md={12}>
                      <Form.Item label="Hotel Level" name="hotel_level" rules={[{ required: true }]}>
                        <Select placeholder="Choose hotel level">
                          <Option value="3-star">3-Star</Option>
                          <Option value="4-star">4-Star</Option>
                          <Option value="5-star">5-Star</Option>
                          <Option value="luxury">Luxury</Option>
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                      <Form.Item label="Hotel Custom Field" name="hotel_custom">
                        <Input placeholder="Any custom hotel note..." />
                      </Form.Item>
                    </Col>
                  </>
                )}

                {selectedService === "apartment" && (
                  <>
                    <Col xs={24} md={12}>
                      <Form.Item label="Room Type" name="room_type" rules={[{ required: true }]}>
                        <Select placeholder="Choose room type">
                          <Option value="executive">Executive</Option>
                          <Option value="deluxe">Deluxe</Option>
                          <Option value="penthouse">Penthouse</Option>
                          <Option value="villa">Villa</Option>
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                      <Form.Item label="Apartment Custom Field" name="apartment_custom">
                        <Input placeholder="Any custom apartment note..." />
                      </Form.Item>
                    </Col>
                  </>
                )}

                <Col span={24}>
                  <Form.Item label="Budget Range" name="budget_range" rules={[{ required: true }]}>
                    <Select placeholder="Choose budget">
                      <Option value="150_200">$150 – $200</Option>
                      <Option value="200_400">$200 – $400</Option>
                      <Option value="400_plus">$400+</Option>
                      <Option value="custom">Custom</Option>
                    </Select>
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item label="Special Needs or Notes" name="special_needs">
                    <Input.TextArea rows={3} placeholder="Anything else..." />
                  </Form.Item>
                </Col>
              </Row>

              <div className="flex justify-end gap-2 mt-3">
                <Button onClick={() => setIsPopupOpen(false)}>Cancel</Button>
                <Button type="primary" onClick={handleSubmit}>
                  Submit Request
                </Button>
              </div>
            </Form>
          </div>
        </div>
      )}
    </div>
  );
}
