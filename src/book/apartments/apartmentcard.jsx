import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  Card,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  DatePicker,
  Row,
  Col,
  Spin
} from "antd";
import dayjs from "dayjs";

const { Meta } = Card;

const ApartmentCard = () => {
  const [apartments, setApartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedApartment, setSelectedApartment] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [form] = Form.useForm();

  const fetchApartments = async () => {
    try {
      const response = await axios.get("https://switchiify.net.rw/bonetProject/backend/public/hotels");
      setApartments(response.data.apartments || []);
    } catch (err) {
      setError("Failed to fetch apartments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApartments();
  }, []);

  const handleBookNow = (apartment) => {
    setSelectedApartment(apartment);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedApartment(null);
    form.resetFields();
  };

  const handleSubmit = async (values) => {
    const payload = {
      apartment: selectedApartment?.hotel_name || selectedApartment?.name,
      names: values.fullName,
      email: values.email,
      phone: values.phone,
      guest: values.guests,
      checkin: dayjs(values.checkinDate).format("YYYY-MM-DD"),
      checkout: dayjs(values.checkoutDate).format("YYYY-MM-DD"),
      number_room: values.number_room,
    };

    try {
      await axios.post("https://switchiify.net.rw/bonetProject/backend/public/apartmentBooking", payload);
      toast.success("\ud83c\udfe0 Apartment booked successfully!");
      closeModal();
    } catch (error) {
      console.error(error);
      toast.error("\u274c Booking failed!");
    }
  };

  if (loading) return <Spin className="mt-8 block mx-auto" tip="Loading apartments..." />;
  if (error) return <p className="text-center mt-5 text-red-500">{error}</p>;

  return (
    <div className="px-4">
      <Row gutter={[16, 16]}>
        {apartments.map((apartment, index) => (
          <Col xs={24} sm={12} md={12} lg={8} key={index}>
            <Card
              hoverable
              cover={
                <img
                  alt={apartment.name}
                  src={apartment.image_url || apartment.image || "/default.jpg"}
                  className="h-60 object-cover w-full"
                />
              }
              className="shadow-md rounded-md"
            >
              <Meta
                title={
                  <span className="text-blue-600 font-bold text-lg">
                    {apartment.hotel_name || apartment.name}
                  </span>
                }
                description={
                  <div className="mt-2">
                    <p className="text-gray-600 text-sm">Spacious apartment with modern amenities.</p>
                    <p className="text-gray-500 text-xs mt-1">{apartment.address || "Location not provided"}</p>
                    <p className="font-semibold mt-2">
                      {apartment.price} {apartment.currency || "USD"}
                    </p>
                  </div>
                }
              />
              <Button
                className="mt-3 w-1/2 py-4 h-[100px] bg-blue-500 hover:bg-blue-600"
                onClick={() => handleBookNow(apartment)}
              >
                Book Now
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={`Booking for ${selectedApartment?.hotel_name || selectedApartment?.name}`}
        open={showModal}
        onCancel={closeModal}
        onOk={() => form.submit()}
        okText="Submit Booking"
        cancelText="Cancel"
        destroyOnClose
        okButtonProps={{
          style: {
            backgroundColor: '#188bff',
            borderColor: '#188bff',
            color: 'white',
            fontWeight: '600',
            padding: '6px 20px',
            borderRadius: '6px'
          }
        }}
      >
        <Form
          layout="vertical"
          form={form}
          onFinish={handleSubmit}
          initialValues={{ guests: 1 }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Full Name"
                name="fullName"
                rules={[{ required: true, message: "Please enter your full name" }]}
              >
                <Input placeholder="Enter your full name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Email"
                name="email"
                rules={[{ required: true, type: "email", message: "Enter a valid email" }]}
              >
                <Input placeholder="Enter your email" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Phone"
                name="phone"
                rules={[{ required: true, message: "Enter your phone number" }]}
              >
                <Input placeholder="Enter phone number" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Guests"
                name="guests"
                rules={[{ required: true, message: "Enter number of guests" }]}
              >
                <InputNumber min={1} className="w-full" placeholder="Guests" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Number of Rooms"
                name="number_room"
                rules={[{ required: true, message: "Enter number of rooms" }]}
              >
                <InputNumber min={1} className="w-full" placeholder="Rooms" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Check-in Date"
                name="checkinDate"
                rules={[{ required: true, message: "Select check-in date" }]}
              >
                <DatePicker className="w-full" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Check-out Date"
                name="checkoutDate"
                rules={[{ required: true, message: "Select check-out date" }]}
              >
                <DatePicker className="w-full" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default ApartmentCard;
