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
import dayjs from "dayjs";

const { Option } = Select;

const TransportForm = () => {
  const [form] = Form.useForm();
  const [ads, setAds] = useState([]);
  const [loadingAds, setLoadingAds] = useState(true);

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const res = await axios.get(
          "https://switchiify.net.rw/bonetProject/backend/public/advertisements"
        );
        setAds(res.data.slice(0, 3));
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
      const formattedData = {
        name: values.name,
        email: values.email,
        datetime: values.datetime
          ? dayjs(values.datetime).format("YYYY-MM-DD HH:mm:ss")
          : null,
        pickup: values.pickup,
        dropoff: values.dropoff,
        passengers: values.passengers,
        vehicle: values.vehicle,
        notes: values.notes || null,
        adds_on: values.adds_on?.join(", ") || null, // ✅ match database column
      };

      const response = await axios.post(
        "https://switchiify.net.rw/bonetProject/backend/public/tourTransports",
        formattedData
      );

      console.log(formattedData)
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
          Please fill out this form to search for the best recommended
          transport.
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
              <Form.Item
                label="Email"
                name="email"
                rules={[{ required: true, type: "email" }]}
              >
                <Input placeholder="Enter your email" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Datetime"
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
                label="Passengers"
                name="passengers"
                rules={[{ required: true }]}
              >
                <Input type="number" min={1} placeholder="Number of passengers" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Vehicle Type"
                name="vehicle"
                rules={[{ required: true }]}
              >
                <Select placeholder="Select Vehicle">
                  <Option value="suv">SUVs for adventure travel</Option>
                  <Option value="safari">Safari Land Cruiser</Option>
                  <Option value="minivans">Tourist Minivans (7–14 seaters)</Option>
                  <Option value="buses">Tourism Buses (28+ seaters)</Option>
                </Select>
              </Form.Item>
            </Col>

            {/* ✅ FIXED Field Name */}
            <Col span={12}>
              <Form.Item label="Tourist Add-ons & Support" name="adds_on">
                <Select mode="multiple" placeholder="Select Add-ons">
                  <Option value="driver-guides">Experienced driver-guides</Option>
                  <Option value="multilingual-staff">
                    Multilingual staff (English, French, Kinyarwanda)
                  </Option>
                  <Option value="water-wifi">Bottled water and Wi-Fi</Option>
                  <Option value="itinerary-support">
                    Travel route support & itinerary suggestions
                  </Option>
                  <Option value="airport-meet">Airport meet & greet</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Extra Notes" name="notes">
                <Input.TextArea
                  rows={3}
                  placeholder="Any preferences or luggage details?"
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <div className="flex justify-center mt-2 mb-2">
                <Button type="primary" htmlType="submit">
                  Submit Tourism Transport
                </Button>
              </div>
            </Col>
          </Row>
        </Form>
      </div>

      {/* Advertisement Section */}
      <div className="w-full md:w-[320px]">
        <Card
          title="Sponsored Ads"
          className="shadow-md border border-gray-200"
        >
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
