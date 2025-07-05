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

const TransportForm = () => {
  const [form] = Form.useForm();
  const [ads, setAds] = useState([]);
  const [loadingAds, setLoadingAds] = useState(true);

  // Fetch advertisements on mount
  useEffect(() => {
    const fetchAds = async () => {
      try {
        const res = await axios.get(
          "https://switchiify.net.rw/bonetProject/backend/public/advertisements"
        );
        setAds(res.data.slice(0, 3)); // Take only first 3 ads
      } catch (err) {
        console.error("Failed to load advertisements:", err);
      } finally {
        setLoadingAds(false);
      }
    };

    fetchAds();
  }, []);

  const onFinish = async (values) => {
    try {
      // Convert addons array to comma-separated string for adds_on
      const adds_on = Array.isArray(values.addons)
        ? values.addons.join(", ")
        : "";

      const formattedData = {
        ...values,
        datetime: values.datetime ? values.datetime.toISOString() : null,
        adds_on,          // rename addons -> adds_on with proper format
      };

      // Remove the original addons key to avoid confusion
      delete formattedData.addons;

      const response = await axios.post(
        "https://switchiify.net.rw/bonetProject/backend/public/tourTransports",
        formattedData
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Transport request submitted successfully!");
        form.resetFields();
      } else {
        toast.error("Failed to submit transport request.");
      }
    } catch (error) {
      toast.error("An error occurred while submitting the form.");
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Form Section */}
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-blue-500 mb-2">
          Tourism Transport
        </h1>
        <p className="text-[16px] text-gray-700 mb-6">
          Please fill out this form to search for the best recommended transport.
        </p>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          className="bg-white border border-gray-300 rounded-xl shadow-md"
        >
          <Row gutter={24} className="p-5">
            <Col span={12}>
              <Form.Item
                label="Full Name"
                name="name"
                rules={[{ required: true }]}
              >
                <Input placeholder="Enter your name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Email" name="email" rules={[{ required: true }]}>
                <Input placeholder="Enter your email" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Date & Time"
                name="datetime"
                rules={[{ required: true }]}
              >
                <DatePicker showTime className="w-full" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Pickup Location"
                name="pickup"
                rules={[{ required: true }]}
              >
                <Input placeholder="Where should we pick you?" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Drop-off Location"
                name="dropoff"
                rules={[{ required: true }]}
              >
                <Input placeholder="Where should we drop you?" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Number of Passengers"
                name="passengers"
                rules={[{ required: true }]}
              >
                <Input
                  type="number"
                  min={1}
                  placeholder="Number of passengers"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Car Type"
                name="vehicle"
                rules={[{ required: true }]}
              >
                <Select placeholder="Select vehicle">
                  <Option value="suv">SUVs for Adventure Travel</Option>
                  <Option value="cruiser">Safari Land Cruiser</Option>
                  <Option value="minivan">Tourist Minivans (7–14 Seaters)</Option>
                  <Option value="bus">Tourist Buses (28+ Seaters)</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Tourist Add-ons & Support"
                name="addons"
                rules={[{ required: true, message: "Please select at least one add-on" }]}
              >
                <Select mode="multiple" placeholder="Select available add-ons" allowClear>
                  <Option value="driver">Experienced driver-guides</Option>
                  <Option value="multilingual">
                    Multilingual staff (English, French, Kinyarwanda)
                  </Option>
                  <Option value="water-wifi">Bottled water and Wi-Fi</Option>
                  <Option value="route-support">
                    Travel route support & itinerary suggestions
                  </Option>
                  <Option value="meet-greet">Airport meet & greet</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Extra Notes" name="notes">
                <Input.TextArea rows={3} placeholder="Any preferences or luggage details?" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <div className="flex justify-center mt-2 mb-2">
                <Button type="primary" htmlType="submit">
                  Submit Tour Transport
                </Button>
              </div>
            </Col>
          </Row>
        </Form>
      </div>

      {/* Advertisement Section */}
      <div className="w-full md:w-[320px]">
        <Card title="Sponsored Ads" className="shadow-md border border-gray-200">
          {loadingAds ? (
            <Spin />
          ) : ads.length > 0 ? (
            ads.map((ad) => (
              <div key={ad.id} className="mb-4 border-b pb-2">
                {ad.image && (
                  <img
                    src={`https://switchiify.net.rw/bonetProject/backend/public/${ad.image}`}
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

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default TransportForm;
