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
  InputNumber,
  DatePicker,
} from "antd";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import dayjs from "dayjs";
import AccommodationForm from "../../book/custom/CustomCard";
import axios from "axios";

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
      apartment: selectedApartment.name,
      names: values.fullName,
      email: values.email,
      phone: values.phone,
      guest: values.guests,
      checkin: dayjs(values.checkinDate).format("YYYY-MM-DD"),
      checkout: dayjs(values.checkoutDate).format("YYYY-MM-DD"),
      number_room: values.number_room,
    };
    const response=await axios.post('https://switchiify.net.rw/bonetProject/backend/public/apartmentBooking',payload);
    //console.log("Booking Payload:", response);
    toast.success("🏠 Apartment booked successfully!");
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
  Book Apartment Accommodation
</button>


       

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
        onOk={() => form.submit()}
        okText="Submit Booking"
        cancelText="Cancel"
        destroyOnClose
        okButtonProps={{
          style: {
            backgroundColor: "#188bff",
            borderColor: "#188bff",
            color: "white",
            fontWeight: "600",
            padding: "6px 20px",
            borderRadius: "6px",
          },
        }}
      >
        <Form layout="vertical" form={form} onFinish={handleSubmit} initialValues={{ guests: 1 }}>
          <Form.Item label="Full Name" name="fullName" rules={[{ required: true, message: "Enter your full name" }]}>
            <Input placeholder="Enter full name" />
          </Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: true, type: "email", message: "Enter valid email" }]}>
            <Input placeholder="Enter email" />
          </Form.Item>
          <Form.Item label="Phone" name="phone" rules={[{ required: true, message: "Enter phone number" }]}>
            <Input placeholder="Enter phone number" />
          </Form.Item>
          <Form.Item label="Guests" name="guests" rules={[{ required: true }]}>
            <InputNumber min={1} className="w-full" placeholder="Guests" />
          </Form.Item>
          <Form.Item label="Number of Rooms" name="number_room" rules={[{ required: true }]}>
            <InputNumber min={1} className="w-full" placeholder="Rooms" />
          </Form.Item>
          <Form.Item label="Check-in Date" name="checkinDate" rules={[{ required: true }]}>
            <DatePicker className="w-full" />
          </Form.Item>
          <Form.Item label="Check-out Date" name="checkoutDate" rules={[{ required: true }]}>
            <DatePicker className="w-full" />
          </Form.Item>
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
