// src/book/HotelCard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
  Input,
  DatePicker,
  InputNumber,
} from "antd";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import dayjs from "dayjs";

const HotelCard = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [form] = Form.useForm();

  const fetchHotels = async () => {
    try {
      const response = await axios.get(
        "https://switchiify.net.rw/bonetProject/backend/public/hotels"
      );
      setHotels(response.data.hotels);
    } catch (err) {
      setError("Failed to fetch hotels");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleBookNow = (hotel) => {
    setSelectedHotel(hotel);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedHotel(null);
    form.resetFields();
  };

  const handleSubmit = async (values) => {
    const payload = {
      hotel: selectedHotel.hotel_name || selectedHotel.hotel,
      names: values.fullName,
      email: values.email,
      phone: values.phone,
      guest: values.guests,
      checkin: dayjs(values.checkinDate).format("YYYY-MM-DD"),
      checkout: dayjs(values.checkoutDate).format("YYYY-MM-DD"),
      number_room: values.number_room,
    };

    try {
      await axios.post(
        "https://switchiify.net.rw/bonetProject/backend/public/hotelBooking",
        payload
      );
      toast.success("Booking submitted successfully!");
      closeModal();
    } catch (error) {
      console.error(error);
      toast.error("Booking submission failed!");
    }
  };

  if (loading) return <p className="text-center mt-5">Loading hotels...</p>;
  if (error) return <p className="text-center mt-5 text-red-500">{error}</p>;

  return (
    <div className="px-4">
      <Row gutter={[16, 16]}>
        {hotels.map((hotel, index) => (
          <Col xs={24} sm={12} md={12} lg={8} key={index}>
            <Card
              hoverable
              cover={
                <img
                  alt={hotel.hotel_name}
                  src={hotel.image_url}
                  className="h-60 object-cover w-full"
                />
              }
              className="shadow rounded-md"
            >
              <h1 className="text-lg font-semibold text-blue-500">
                {hotel.hotel_name}
              </h1>
              <p className="text-sm text-gray-500">
                Located {hotel.distance_to_center} km from city center. {" "}
                {hotel.is_free_cancellable ? "Free cancellation available." : ""}
              </p>
              <p className="mt-2 text-sm text-gray-600">{hotel.address}</p>
              <p className="text-blue-600 font-bold">
                {hotel.price} {hotel.currency}
              </p>
              <Button
                className="mt-3 w-1/2 py-4 h-[100px] bg-blue-500 hover:bg-blue-600"
                onClick={() => handleBookNow(hotel)}
              >
                Book Now
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
  title={`Booking for ${selectedHotel?.hotel_name}`}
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
  borderRadius: '6px',
  transition: 'background-color 0.3s ease',
}
  }}
  cancelButtonProps={{
    style: {
      backgroundColor: '#f0f0f0',
      borderColor: '#ccc',
      color: '#333',
      fontWeight: '500',
      padding: '6px 20px',
      borderRadius: '6px',
    },
  }}
>
  

        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          preserve={false}
        >
          <Form.Item
            label="Full Name"
            name="fullName"
            rules={[{ required: true, message: "Please enter your full name" }]}
          >
            <Input placeholder="Enter your name" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please enter your email" }]}
          >
            <Input type="email" placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Phone"
            name="phone"
            rules={[{ required: true, message: "Please enter your phone" }]}
          >
            <Input type="tel" placeholder="Enter your phone number" />
          </Form.Item>

          <Form.Item
            label="Number of Guests"
            name="guests"
            rules={[{ required: true }]}
          >
            <InputNumber min={1} className="w-full" />
          </Form.Item>

          <Form.Item
            label="Number of Rooms"
            name="number_room"
            rules={[{ required: true }]}
          >
            <InputNumber min={1} className="w-full" />
          </Form.Item>

          <Form.Item
            label="Check-in Date"
            name="checkinDate"
            rules={[{ required: true }]}
          >
            <DatePicker className="w-full" />
          </Form.Item>

          <Form.Item
            label="Check-out Date"
            name="checkoutDate"
            rules={[{ required: true }]}
          >
            <DatePicker className="w-full" />
          </Form.Item>
        </Form>
      </Modal>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default HotelCard;
