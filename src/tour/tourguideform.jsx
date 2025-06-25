import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Select,
  DatePicker,
  Row,
  Col,
  Button,
  Card,
  Spin,
} from "antd";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const { Option } = Select;
const { RangePicker } = DatePicker;

const TourGuideForm = () => {
  const [form] = Form.useForm();
  const [ads, setAds] = useState([]);
  const [loadingAds, setLoadingAds] = useState(true);

  // Fetch advertisements
  useEffect(() => {
    const fetchAds = async () => {
      try {
        const res = await axios.get("https://switchiify.net.rw/bonetProject/backend/public/advertisements");
        setAds(res.data.slice(0, 3)); // Take only 3 ads
      } catch (err) {
        console.error("Failed to load ads:", err);
      } finally {
        setLoadingAds(false);
      }
    };

    fetchAds();
  }, []);

  const handleSubmit = async (values) => {
    try {
      const payload = {
        full_name: values.fullName,
        email: values.email,
        language: values.language,
        destinations: values.destinations,
        travelDates: values.travelDates.map((d) => d.format("YYYY-MM-DD")),
        tour_type: values.tourType,
        activity_level: values.activityLevel,
        budget: values.budget,
        travelers: values.travelers,
        duration: values.duration,
        transport: values.transport,
        requests: values.requests,
      };

      await axios.post(
        "https://switchiify.net.rw/bonetProject/backend/public/tourGuides",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      toast.success("Tour guide request submitted successfully!");
      form.resetFields();
    } catch (error) {
      console.error(error);
      toast.error("Submission failed. Please try again.");
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Form section */}
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-blue-500 mb-2">Tour Guide Form</h1>
        <p className="text-[16px] text-gray-700 mb-6">
          Please fill out this form to help us find your best tour options.
        </p>

        <Form
          layout="vertical"
          form={form}
          onFinish={handleSubmit}
          className="bg-white border border-gray-300 rounded-xl shadow-md"
        >
          <Row gutter={24} className="p-5">
            <Col span={12}>
              <Form.Item label="Full Name" name="fullName" rules={[{ required: true }]}>
                <Input placeholder="Enter your name" />
              </Form.Item>
              <Form.Item label="Email" name="email" rules={[{ required: true, type: "email" }]}>
                <Input placeholder="Enter your email" />
              </Form.Item>
              <Form.Item label="Preferred Language" name="language" rules={[{ required: true }]}>
                <Select placeholder="Select language">
                  <Option value="english">English</Option>
                  <Option value="french">French</Option>
                  <Option value="kinyarwanda">Kinyarwanda</Option>
                </Select>
              </Form.Item>
              <Form.Item label="Destination(s)" name="destinations" rules={[{ required: true }]}>
                <Input placeholder="e.g. Kigali, Musanze" />
              </Form.Item>
              <Form.Item label="Travel Dates" name="travelDates" rules={[{ required: true }]}>
                <RangePicker className="w-full" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Tour Type" name="tourType" rules={[{ required: true }]}>
                <Select mode="multiple" placeholder="Select tour types">
                  <Option value="cultural">Cultural & Historical</Option>
                  <Option value="nature">Nature & Wildlife</Option>
                  <Option value="city">City Tours</Option>
                  <Option value="adventure">Adventure / Hiking</Option>
                  <Option value="relaxation">Relaxation / Wellness</Option>
                  <Option value="food">Food & Drink</Option>
                  <Option value="religious">Religious Sites</Option>
                  <Option value="beach">Beach & Resort</Option>
                </Select>
              </Form.Item>

              <Form.Item label="Activity Level" name="activityLevel" rules={[{ required: true }]}>
                <Select placeholder="Select level">
                  <Option value="low">Low</Option>
                  <Option value="moderate">Moderate</Option>
                  <Option value="high">High</Option>
                </Select>
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="Budget ($)" name="budget" rules={[{ required: true }]}>
                    <Input type="number" placeholder="Total" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Travelers" name="travelers" rules={[{ required: true }]}>
                    <Input type="number" placeholder="Number" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label="Duration" name="duration" rules={[{ required: true }]}>
                <Select placeholder="Select duration">
                  <Option value="half-day">Half-day</Option>
                  <Option value="full-day">Full-day</Option>
                  <Option value="multi-day">Multi-day</Option>
                </Select>
              </Form.Item>

              <Form.Item label="Transport Preference" name="transport" rules={[{ required: true }]}>
                <Select placeholder="Select transport">
                  <Option value="private">Private Car</Option>
                  <Option value="group">Group Bus</Option>
                  <Option value="walking">Walking</Option>
                  <Option value="motorcycle">Motorcycle</Option>
                  <Option value="any">Open to Any</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Special Requests" name="requests">
                <Input.TextArea rows={3} placeholder="Any special requests?" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <div className="flex justify-center mt-4 mb-2">
                <Button type="primary" htmlType="submit">
                  Submit Tour
                </Button>
              </div>
            </Col>
          </Row>
        </Form>
      </div>

      {/* Advertisement section */}
      <div className="w-full md:w-[320px]">
        <Card title="Sponsored Ads" className="shadow-md border border-gray-200">
          {loadingAds ? (
            <Spin />
          ) : ads.length > 0 ? (
            ads.map((ad) => (
              <div key={ad.id} className="mb-4 border-b pb-2">
                {ad.image && (
                  <img
                    src={`https://switchiify.net.rw/bonetProject/backend/public/uploads/${ad.image}`}
                    alt={ad.title}
                    className="w-full h-32 object-cover rounded mb-2"
                  />
                )}
                <h4 className="font-semibold text-blue-500">{ad.adv_title}</h4>
                <p className="text-sm text-gray-700 line-clamp-3">{ad.subtitle}</p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">No advertisements available.</p>
          )}
        </Card>
      </div>

      {/* Toasts */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default TourGuideForm;
