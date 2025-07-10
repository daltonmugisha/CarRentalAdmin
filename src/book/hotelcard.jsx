// src/book/HotelCard.jsx
import React, { useState } from "react";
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
import AccommodationHotel from "../book/custom/hotelCustom";
import axios from "axios";

const sampleHotels = [
  {
    hotel_name: "Kigali Serena Hotel",
    image_url: "/image/kivuserena.png",
    price: 150,
    currency: "USD",
    location: "Kigali City Center",
  },
  {
    hotel_name: "One&Only Gorilla's Nest",
    image_url: "/image/one.png",
    price: 1200,
    currency: "USD",
    location: "Volcanoes National Park",
  },
  {
    hotel_name: "Lake Kivu Serena Hotel",
    image_url: "/image/kivuserena.png",
    price: 180,
    currency: "USD",
    location: "Gisenyi, Lake Kivu",
  },
  {
    hotel_name: "Hotel des Mille Collines",
    image_url: "/image/millecolline.png",
    price: 110,
    currency: "USD",
    location: "Kigali - Nyarugenge",
  },
  {
    hotel_name: "Heaven Boutique Hotel",
    image_url: "/image/heaven.png",
    price: 90,
    currency: "USD",
    location: "Kiyovu, Kigali",
  },
  {
    hotel_name: "Radisson Blu Hotel",
    image_url: "/image/radison.png",
    price: 200,
    currency: "USD",
    location: "Kigali Convention Center",
  },
  {
    hotel_name: "Kivu Marina Bay Hotel",
    image_url: "/image/kivumarina.png",
    price: 160,
    currency: "USD",
    location: "Rusizi, Lake Kivu",
  },
  {
    hotel_name: "Classic Hotel",
    image_url: "/image/serena.png",
    price: 60,
    currency: "USD",
    location: "Musanze",
  }
];


const HotelCard = () => {
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [form] = Form.useForm();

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
      hotel: selectedHotel.hotel_name,
      names: values.fullName,
      email: values.email,
      phone: values.phone,
      guest: values.guests,
      checkin: dayjs(values.checkinDate).format("YYYY-MM-DD"),
      checkout: dayjs(values.checkoutDate).format("YYYY-MM-DD"),
      number_room: values.number_room,
    };

    const response=await axios.post('https://switchiify.net.rw/bonetProject/backend/public/hotelBooking',payload);

    
    //console.log("Booking Payload:", response);
    toast.success("🏨 Hotel booked successfully!");
    closeModal();
  };

  return (
    <div className="px-4">
      {/* Custom Button */}
      <div className="flex justify-end mb-4">
        <button
  onClick={() => setShowCustomModal(true)}
  className="cursor-pointer bg-gradient-to-r from-blue-600 to-sky-500 text-white px-6 py-2 rounded-lg shadow-md font-semibold hover:from-blue-700 hover:to-sky-600 transition-all duration-300"
>
  Book Hotel Accommodation
</button>
      </div>

      {/* Hotel Cards */}
      <Row gutter={[16, 16]}>
        {sampleHotels.map((hotel, index) => (
          <Col xs={24} sm={12} md={12} lg={8} key={index}>
            <Card
              hoverable
              cover={
                <img
                  alt={hotel.hotel_name}
                  src={hotel.image_url}
                  className="h-60 object-cover w-full"
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/300x200?text=Hotel+Image")
                  }
                />
              }
              className="shadow rounded-md"
            >
              <h1 className="text-lg font-semibold text-blue-500">
                {hotel.hotel_name}
              </h1>
              <p className="text-sm text-gray-600">{hotel.location}</p>
              <p className="text-blue-600 font-bold">
                {/* {hotel.price} {hotel.currency} */}
              </p>
              <Button
                className="mt-3 w-full bg-blue-500 hover:bg-blue-600 text-white"
                onClick={() => handleBookNow(hotel)}
              >
                Book Now
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Booking Modal */}
      <Modal
        title={`Booking for ${selectedHotel?.hotel_name}`}
        open={showModal}
        onCancel={closeModal}
        onOk={() => form.submit()}
        okText="Submit Booking"
        cancelText="Cancel"
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit} preserve={false}>
          <Form.Item
            label="Full Name"
            name="fullName"
            rules={[{ required: true, message: "Please enter your full name" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, type: "email", message: "Please enter a valid email" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Phone"
            name="phone"
            rules={[{ required: true, message: "Please enter your phone number" }]}
          >
            <Input />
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

      {/* Custom Modal */}
      <Modal
        title="Custom Hotel Accommodation Request"
        open={showCustomModal}
        onCancel={() => setShowCustomModal(false)}
        footer={null}
        destroyOnClose
      >
        <AccommodationHotel />
      </Modal>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default HotelCard;
