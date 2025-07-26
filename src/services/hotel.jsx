import { useRef, useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import {
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Row,
  Col,
  Modal,
  TimePicker,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  TeamOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useJsApiLoader,Autocomplete } from "@react-google-maps/api"; // Make sure to have this installed and set up!

const { Option } = Select;
const { RangePicker } = DatePicker;

export default function HotelHospitality({  }) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("hotel");
  const [rentTime, setRentTime] = useState(null);
  const [form] = Form.useForm();
  const bookingRef = useRef(null);

  const pickupRef = useRef(null);
  const dropoffRef = useRef(null);
 const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyDBaDarG-S951BPfZoUCScMSe_T_v8M0pE",
    libraries: ["places"],
  });
  const services = t("hotelHospitality.services", { returnObjects: true });

  // Handle place changes for Google Maps Autocomplete
  const handlePlaceChange = (fieldName, ref) => {
    if (ref.current) {
      const place = ref.current.getPlace();
      if (place?.formatted_address) {
        form.setFieldsValue({ [fieldName]: place.formatted_address });
      } else if (place?.name) {
        form.setFieldsValue({ [fieldName]: place.name });
      }
    }
  };

  const scrollToTourism = () => {
  setActiveComponent("tourism");
  setBookedHotel(null);
  setBookedApartment(null);
  setBookedTransport(null);
  setTourData(null);
  setShowDetailsMobile(false);

  setTimeout(() => {
    const elem = document.getElementById("tourism-section");
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  }, 100); // slight delay to let rendering happen
};


  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const [checkinDate, checkoutDate] = values.date_range || [];

      let payload = {
        full_name: values.full_name,
        email: values.email,
        phone: values.phone,
        guests: values.guests,
        purpose_of_stay: values.purpose_of_stay,
        location: values.location,
        transport: values.transport,
        checkin_date: checkinDate?.format("YYYY-MM-DD"),
        checkout_date: checkoutDate?.format("YYYY-MM-DD"),
        special_needs: values.special_needs || "",
        budget_range: values.budget_range,
      };

      if (selectedService === "hotel") {
        payload = {
          ...payload,
          hotel_level: values.hotel_level,
          hotel_custom: values.hotel_custom,
        };
      } else if (selectedService === "apartment") {
        payload = {
          ...payload,
          room_type: values.room_type,
          apartment_custom: values.apartment_custom,
        };
      } else if (selectedService === "transport") {
        payload = {
          ...payload,
          transport_service: values.transport_service,
          transport_type: values.transport_type,
          car_type: values.car_type,
          seats: values.seats,
          rent_time: values.rent_time,
          number_of_days: values.number_of_days || null,
          pickup_location: values.pickup_location,
          dropoff_location: values.dropoff_location,
          pickup_date: values.pickup_date?.format("YYYY-MM-DD"),
          pickup_time: values.pickup_time?.format("HH:mm"),
        };
      }

      const url =
        selectedService === "hotel"
          ? "https://switchiify.net.rw/bonetProject/backend/public/hotel-requests"
          : selectedService === "apartment"
          ? "https://switchiify.net.rw/bonetProject/backend/public/apartment-requests"
          : "https://switchiify.net.rw/bonetProject/backend/public/transportBooking";

      await axios.post(url, payload);
      toast.success("✅ Request submitted!");
      form.resetFields();
      setRentTime(null);
      setIsPopupOpen(false);
    } catch (err) {
      console.error(err);
      toast.error("❌ Submission failed");
    }
  };

  return (
    <div className="p-4 max-w-screen-xl mx-auto">
      <ToastContainer position="top-center" />

      {/* HEADER */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-[#188bff] bg-clip-text text-transparent">
          {t("hotelHospitality.title")}
        </h1>
        <p className="text-base text-gray-700 mb-4">
          {t("hotelHospitality.description")}
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button
            ref={bookingRef}
            onClick={() => setIsPopupOpen(true)}
            className="bg-[#188bff] text-white px-6 py-3 rounded-lg shadow hover:opacity-80 flex items-center gap-2"
          >
            <FaPhoneAlt /> {t("hotelHospitality.contactButton")}
          </button>

          <a
            href="https://api.whatsapp.com/send?phone=250726300260"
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

      {/* SERVICES LIST */}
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

              {service.title === "Personalized Tourism Guides" && (
               <button
  className="mt-4 px-5 py-2 bg-[#188bff] text-white rounded hover:opacity-90 transition"
  onClick={() => navigate("/bookNow#tourism")}  
>
  {service.BookButton || "Book Tourism Guide"}
</button>

              )}
            </div>
          </div>
        ))}
      </div>

      {/* MODAL BOOKING FORM */}
      <Modal
        title={
          <span className="text-[#188bff] text-lg font-semibold">
            Travel & Hospitality Booking
          </span>
        }
        open={isPopupOpen}
        onCancel={() => setIsPopupOpen(false)}
        footer={null}
        width={700}
        centered
      >
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Select Service
          </label>
          <Select
            className="w-full"
            value={selectedService}
            onChange={(val) => {
              setSelectedService(val);
              form.resetFields();
              setRentTime(null);
            }}
          >
            <Option value="hotel">Hotel</Option>
            <Option value="apartment">Apartment</Option>
            <Option value="transport">Transport</Option>
          </Select>
        </div>

        <Form layout="vertical" form={form}>
          <Row gutter={16}>
            {/* Common fields for all */}
            <Col xs={24} md={12}>
              <Form.Item
                label="Full Name"
                name="full_name"
                rules={[{ required: true, message: "Enter full name" }]}
              >
                <Input
                  prefix={<UserOutlined />}
                  placeholder="Enter full name"
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Enter email" },
                  { type: "email", message: "Enter a valid email" },
                ]}
              >
                <Input
                  prefix={<MailOutlined />}
                  placeholder="Enter email"
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                label="Phone"
                name="phone"
                rules={[{ required: true, message: "Enter phone number" }]}
              >
                <Input placeholder="Enter phone" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                label="Guests"
                name="guests"
                rules={[{ required: true, message: "Enter number of guests" }]}
              >
                <Input
                  type="number"
                  min={1}
                  placeholder="Number of guests"
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item
                label="Purpose of Stay"
                name="purpose_of_stay"
                rules={[{ required: true, message: "Select purpose" }]}
              >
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
              <Form.Item
                label="Location"
                name="location"
                rules={[{ required: true, message: "Enter location" }]}
              >
                <Input placeholder="e.g., Kigali" />
              </Form.Item>
            </Col>

            {/* Hotel specific */}
            {selectedService === "hotel" && (
              <Col xs={24} md={12}>
                <Form.Item
                  label="Stay Dates"
                  name="date_range"
                  rules={[{ required: true, message: "Select stay dates" }]}
                >
                  <RangePicker className="w-full" />
                </Form.Item>
              </Col>
            )}
            {selectedService === "hotel" && (
              <Col xs={24} md={12}>
                <Form.Item
                  label="Hotel Level"
                  name="hotel_level"
                  rules={[{ required: true, message: "Select hotel level" }]}
                >
                  <Select placeholder="Choose hotel level">
                    <Option value="3-star">3-Star</Option>
                    <Option value="4-star">4-Star</Option>
                    <Option value="5-star">5-Star</Option>
                    <Option value="luxury">Luxury</Option>
                  </Select>
                </Form.Item>
              </Col>
            )}

            {/* Apartment specific */}
            {selectedService === "apartment" && (
              <>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Stay Dates"
                    name="date_range"
                    rules={[{ required: true, message: "Select stay dates" }]}
                  >
                    <RangePicker className="w-full" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Room Type"
                    name="room_type"
                    rules={[{ required: true, message: "Select room type" }]}
                  >
                    <Select placeholder="Choose room type">
                      <Option value="executive">Executive</Option>
                      <Option value="deluxe">Deluxe</Option>
                      <Option value="penthouse">Penthouse</Option>
                      <Option value="villa">Villa</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </>
            )}

            {/* Transport specific */}
            {selectedService === "transport" && (
              <>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="Transport Service"
                    name="transport_service"
                    rules={[{ required: true, message: "Select service" }]}
                  >
                    <Select placeholder="Select Service" onChange={() => {
                      // Reset dropoff location when service changes to update disabled input if needed
                      form.setFieldsValue({ dropoff_location: undefined });
                    }}>
                      <Option value="Airport Transfers">Airport Transfers</Option>
                      <Option value="Hotel to Airport Pickups">Hotel to Airport Pickups</Option>
                      <Option value="Local Business Transport">Local Business Transport</Option>
                      <Option value="City Tours & Excursions">City Tours & Excursions</Option>
                      <Option value="Conference & Event Transport">Conference & Event Transport</Option>
                    </Select>
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    label="Transport Type"
                    name="transport_type"
                    rules={[{ required: true, message: "Select type" }]}
                  >
                    <Select placeholder="Select Type">
                      <Option value="Business & VIP Transport">Business & VIP Transport</Option>
                      <Option value="Standard Transport">Standard Transport</Option>
                    </Select>
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    label="Car Type"
                    name="car_type"
                    rules={[{ required: true, message: "Select Car Type" }]}
                  >
                    <Select placeholder="Select Car Type">
                      <Option value="Executive Sedans – First-Class (VIP)">
                        Executive Sedans – First-Class (VIP)
                      </Option>
                      <Option value="Luxury SUVs – First-Class (VIP)">
                        Luxury SUVs – First-Class (VIP)
                      </Option>
                      <Option value="Business-Class Sedans – Second-Class (Executive)">
                        Business-Class Sedans – Second-Class (Executive)
                      </Option>
                      <Option value="Reliable SUVs – Second-Class (Business & NGO Use)">
                        Reliable SUVs – Second-Class (Business & NGO Use)
                      </Option>
                      <Option value="Luxury Vans – VIP Group Transport">
                        Luxury Vans – VIP Group Transport
                      </Option>
                    </Select>
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    label="Number of Seats"
                    name="seats"
                    rules={[{ required: true, message: "Enter seats" }]}
                  >
                    <Input
                      type="number"
                      min={1}
                      prefix={<TeamOutlined />}
                      placeholder="Seats"
                    />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item label="Rent Time" name="rent_time">
                    <Select
                      placeholder="Select Rent Time"
                      allowClear
                      onChange={(value) => setRentTime(value)}
                    >
                      <Option value="whole day">Whole Day</Option>
                      <Option value="half day">Half Day</Option>
                      <Option value="trip">Trip</Option>
                      <Option value="more days">More Days</Option>
                    </Select>
                  </Form.Item>
                </Col>

                {rentTime === "more days" && (
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Number of Days"
                      name="number_of_days"
                      rules={[{ required: true, message: "Enter number of days" }]}
                    >
                      <Input type="number" min={1} placeholder="Enter number of days" />
                    </Form.Item>
                  </Col>
                )}

                <Col xs={24} md={12}>
                  <Form.Item
                    label="Pickup Location"
                    name="pickup_location"
                    rules={[{ required: true, message: "Enter pickup location" }]}
                  >
                    {isLoaded ? (
                      <Autocomplete
                        onLoad={(ref) => (pickupRef.current = ref)}
                        onPlaceChanged={() => handlePlaceChange("pickup_location", pickupRef)}
                      >
                        <Input
                          prefix={<EnvironmentOutlined />}
                          placeholder="Pickup Location"
                        />
                      </Autocomplete>
                    ) : (
                      <Input disabled placeholder="Loading maps..." />
                    )}
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    label="Drop-off Location"
                    name="dropoff_location"
                    rules={[{ required: true, message: "Enter drop-off location" }]}
                  >
                    {form.getFieldValue("transport_service") === "Hotel to Airport Pickups" ? (
                      <Input value="Kigali International Airport" disabled />
                    ) : isLoaded ? (
                      <Autocomplete
                        onLoad={(ref) => (dropoffRef.current = ref)}
                        onPlaceChanged={() => handlePlaceChange("dropoff_location", dropoffRef)}
                      >
                        <Input
                          prefix={<EnvironmentOutlined />}
                          placeholder="Drop-off Location"
                        />
                      </Autocomplete>
                    ) : (
                      <Input disabled placeholder="Loading maps..." />
                    )}
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    label="Pickup Date"
                    name="pickup_date"
                    rules={[{ required: true, message: "Select pickup date" }]}
                  >
                    <DatePicker
                      className="w-full"
                      suffixIcon={<CalendarOutlined />}
                    />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    label="Pickup Time"
                    name="pickup_time"
                    rules={[{ required: true, message: "Select pickup time" }]}
                  >
                    <TimePicker
                      format="HH:mm"
                      className="w-full"
                      suffixIcon={<CalendarOutlined />}
                    />
                  </Form.Item>
                </Col>
              </>
            )}

            {/* Common Transport (bottom select) */}
            {selectedService !== "transport" && (
  <>
    <Col span={24}>
      <Form.Item
        label="Transport"
        name="transport"
        rules={[{ required: true, message: "Select Transport" }]}
      >
        <Select placeholder="Select Transport">
          <Option value="Executive Sedans – First-Class (VIP)">
            Executive Sedans – First-Class (VIP)
          </Option>
          <Option value="Luxury SUVs – First-Class (VIP)">
            Luxury SUVs – First-Class (VIP)
          </Option>
          <Option value="Business-Class Sedans – Second-Class (Executive)">
            Business-Class Sedans – Second-Class (Executive)
          </Option>
          <Option value="Reliable SUVs – Second-Class (Business & NGO Use)">
            Reliable SUVs – Second-Class (Business & NGO Use)
          </Option>
          <Option value="Luxury Vans – VIP Group Transport">
            Luxury Vans – VIP Group Transport
          </Option>
        </Select>
      </Form.Item>
    </Col>

    <Col span={24}>
      <Form.Item
        label="Budget Range"
        name="budget_range"
        rules={[{ required: true, message: "Choose budget" }]}
      >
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
  </>
)}

          </Row>

          <div className="flex justify-end gap-2 mt-3">
            <Button onClick={() => setIsPopupOpen(false)}>Cancel</Button>
            <Button type="primary" onClick={handleSubmit}>
              Submit Request
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}
