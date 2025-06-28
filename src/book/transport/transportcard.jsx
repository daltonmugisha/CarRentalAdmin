import React, { useEffect, useState, useRef } from "react";
import {
  Row,
  Col,
  Card,
  Select,
  Input,
  DatePicker,
  Button,
  Spin,
  TimePicker,
  Form,
} from "antd";
import {
  TeamOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
  UserOutlined,
  MailOutlined,
} from "@ant-design/icons";
import { useJsApiLoader, Autocomplete } from "@react-google-maps/api";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const { Option } = Select;

const TransportCard = () => {
  const [form] = Form.useForm();
  const [rentTime, setRentTime] = useState(null);
  const [advertisements, setAdvertisements] = useState([]);
  const [loadingAds, setLoadingAds] = useState(true);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyDBaDarG-S951BPfZoUCScMSe_T_v8M0pE",
    libraries: ["places"],
  });

  const pickupRef = useRef(null);
  const dropoffRef = useRef(null);

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const res = await axios.get(
          "https://switchiify.net.rw/bonetProject/backend/public/advertisements"
        );
        setAdvertisements(res.data.slice(0, 3));
      } catch (error) {
        console.error("Failed to fetch advertisements:", error);
      } finally {
        setLoadingAds(false);
      }
    };
    fetchAds();
  }, []);

  const handlePlaceChange = (field, ref) => {
    const place = ref.current.getPlace();
    if (place && place.formatted_address) {
      form.setFieldValue(field, place.formatted_address);
    }
  };

  const handleTransportServiceChange = (value) => {
    if (value === "Hotel to Airport Pickups") {
      form.setFieldsValue({
        transport_service: value,
        dropoff_location: "Kigali International Airport",
        rent_time: undefined,
      });
    } else {
      form.setFieldsValue({
        transport_service: value,
        dropoff_location: undefined,
      });
    }
  };



  const handleContactNow = async () => {
    try {
      const values = await form.validateFields();
      const payload = {
        ...values,
        pickup: values.pickup.format("YYYY-MM-DD"),
        dropoff: values.dropoff.format("HH:mm:ss"),
      };

      const response = await axios.post(
        "https://switchiify.net.rw/bonetProject/backend/public/transportBooking",
        payload
      );

      if (response.data.id) {
        toast.success("Transport request submitted successfully!");
        form.resetFields();
      } else {
        toast.error("Submission failed. Try again.");
      }
    } catch (error) {
      toast.error("Please fill all required fields correctly.");
    }
  };

  return (
    <>
      <ToastContainer />
      <Row gutter={[16, 16]} className="flex-wrap">
        {/* Form Section */}
        <Col xs={24} lg={10}>
          <Card title="Transport Details" className="shadow-lg rounded-xl h-full">
            <Form layout="vertical" form={form} initialValues={{ seats: 1 }}>
              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="Full Name"
                    name="names"
                    rules={[{ required: true, message: "Enter your name" }]}
                  >
                    <Input prefix={<UserOutlined />} placeholder="Full Name" />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                      { required: true, type: "email", message: "Enter a valid email" },
                    ]}
                  >
                    <Input prefix={<MailOutlined />} placeholder="Email Address" />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    label="Transport Service"
                    name="transport_service"
                    rules={[{ required: true, message: "Select service" }]}
                  >
                    <Select onChange={handleTransportServiceChange} placeholder="Select Service">
                      <Option value="Airport Transfers">Airport Transfers</Option>
                      <Option value="Hotel to Airport Pickups">Hotel to Airport Pickups</Option>
                      <Option value="Local Business Transport">Local Business Transport</Option>
                      <Option value="City Tours & Excursions">City Tours & Excursions</Option>
                      <Option value="Conference & Event Transport">Conference & Event Transport</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    label="Transport Type"
                    name="transport_type"
                    rules={[{ required: true, message: "Select type" }]}
                  >
                    <Select placeholder="Select Type">
                      <Option value="Business & VIP Transport">Business & VIP Transport</Option>
                      {/* <Option value="Tourist Transport Services">Tourist Transport Services</Option> */}
                    </Select>
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item
                    label="Car Type"
                    name="car_type"
                    rules={[{ required: true, message: "Select Car Type" }]}
                  >
                    <Select placeholder="Select Car Type">
                      <Option value="Executive Sedans – First-Class (VIP)">Executive Sedans – First-Class (VIP)</Option>
                      <Option value="Luxury SUVs – First-Class (VIP)">Luxury SUVs – First-Class (VIP)</Option>
                      <Option value="Business-Class Sedans – Second-Class (Executive)">Business-Class Sedans – Second-Class (Executive)</Option>
                      <Option value="Reliable SUVs – Second-Class (Business & NGO Use)">Reliable SUVs – Second-Class (Business & NGO Use)</Option>
                      <Option value="Luxury Vans – VIP Group Transport">Luxury Vans – VIP Group Transport</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={24}>
  <Form.Item
    label="Number of Seats"
    name="seats"
    rules={[{ required: true, message: "Enter seats" }]}
  >
    <Input
      type="number"
      min={0}
      prefix={<TeamOutlined />}
      placeholder="Seats"
    />
  </Form.Item>
</Col>

<Col span={24}>
  <Form.Item label="Rent Time" name="rent_time">
    <Select
      placeholder="Select Rent Time"
      allowClear
      onChange={(value) => setRentTime(value)} // <--- This updates the state
    >
      <Option value="whole day">Whole Day</Option>
      <Option value="half day">Half Day</Option>
      <Option value="Trip">Trip</Option>
      <Option value="More Days">More Days</Option>
    </Select>
  </Form.Item>
</Col>

{rentTime === 'More Days' && (
  <Col span={24}>
    <Form.Item
      label="Number of Days"
      name="number_of_days"
      rules={[{ required: true, message: 'Please enter number of days' }]}
    >
      <Input type="number" min={1} placeholder="Enter number of days" />
    </Form.Item>
  </Col>
)}

                <Col span={24}>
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
                        <Input prefix={<EnvironmentOutlined />} placeholder="Pickup Location" />
                      </Autocomplete>
                    ) : (
                      <Input disabled placeholder="Loading maps..." />
                    )}
                  </Form.Item>
                </Col>
                <Col span={24}>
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
                        <Input prefix={<EnvironmentOutlined />} placeholder="Drop-off Location" />
                      </Autocomplete>
                    ) : (
                      <Input disabled placeholder="Loading maps..." />
                    )}
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    label="Pickup Date"
                    name="pickup"
                    rules={[{ required: true, message: "Select pickup date" }]}
                  >
                    <DatePicker className="w-full" suffixIcon={<CalendarOutlined />} />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    label="Pickup Time"
                    name="dropoff"
                    rules={[{ required: true, message: "Select pickup time" }]}
                  >
                    <TimePicker format="HH:mm" className="w-full" suffixIcon={<CalendarOutlined />} />
                  </Form.Item>
                </Col>
                <Col span={24} className="text-center">
                  <Button
                    type="primary"
                    size="large"
                    className="px-10 rounded-full bg-gradient-to-r from-purple-700 to-pink-500"
                    onClick={handleContactNow}
                  >
                    Submit Transport
                  </Button>
                </Col>
              </Row>
            </Form>
          </Card>
        </Col>

        {/* Advertisement Section */}
        <Col xs={24} lg={14}>
  <Card title="Sponsored Services" className="shadow-md border border-gray-200 h-full">
    {loadingAds ? (
      <div className="text-center py-6">
        <Spin />
      </div>
    ) : advertisements.length > 0 ? (
      <Row gutter={[16, 16]}>
        {advertisements.map((ad) => (
          <Col xs={24} sm={12} key={ad.id}>
            <Card
              hoverable
              cover={
                ad.image && (
                  <img
                    src={`https://switchiify.net.rw/bonetProject/backend/public/${ad.image}`}
                    alt={ad.adv_title}
                    className="h-32 object-cover rounded-t"
                  />
                )
              }
              className="h-full"
            >
              <Card.Meta
                title={<span className="text-blue-600 font-semibold">{ad.adv_title}</span>}
                description={
                  <p className="text-sm text-gray-700 mt-2">{ad.subtitle}</p>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>
    ) : (
      <p className="text-sm text-gray-500">No advertisements available.</p>
    )}
  </Card>
</Col>

      </Row>
    </>
  );
};

export default TransportCard;
