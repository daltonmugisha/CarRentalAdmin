import React, { useEffect, useState, useRef } from "react";
import {
  Form,
  Input,
  Select,
  DatePicker,
  TimePicker,
  Button,
  Spin,
  Card,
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
        status: "not replied",
        days_number: values.number_of_days || "",
      };
      //console.log(`data entered ${payload}`);

      const response = await axios.post(
        "https://switchiify.net.rw/bonetProject/backend/public/transportBooking",
        payload
      );

      //console.log(response);
      if (response.data.id) {
        toast.success("✅ Transport request submitted!");
        form.resetFields();
        setRentTime(null);
      } else {
        toast.error("❌ Submission failed.");
      }
    } catch (error) {
      toast.error("⚠️ Please fill all required fields.");
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-blue-500 mb-2">Transport Request</h1>
        <p className="text-[16px] text-gray-700 mb-6">
          Please fill in the details below to request your transport.
        </p>

        <Form
          layout="vertical"
          form={form}
          onFinish={handleContactNow}
          className="bg-white border border-gray-300 rounded-xl shadow-md"
        >
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
            <Form.Item
              label="Full Name"
              name="names"
              rules={[{ required: true, message: "Enter your name" }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Full Name" />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, type: "email", message: "Enter a valid email" }]}
            >
              <Input prefix={<MailOutlined />} placeholder="Email Address" />
            </Form.Item>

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

            <Form.Item
              label="Transport Type"
              name="transport_type"
              rules={[{ required: true, message: "Select type" }]}
            >
              <Select placeholder="Select Type">
                <Option value="Business & VIP Transport">Business & VIP Transport</Option>
              </Select>
            </Form.Item>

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

            <Form.Item
              label="Number of Seats"
              name="seats"
              rules={[{ required: true, message: "Enter seats" }]}
            >
              <Input type="number" min={1} prefix={<TeamOutlined />} placeholder="Seats" />
            </Form.Item>

            <Form.Item label="Rent Time" name="rent_time">
              <Select placeholder="Select Rent Time" allowClear onChange={(value) => setRentTime(value)}>
                <Option value="whole day">Whole Day</Option>
                <Option value="half day">Half Day</Option>
                <Option value="Trip">Trip</Option>
                <Option value="More Days">More Days</Option>
              </Select>
            </Form.Item>

            {rentTime === "More Days" && (
              <Form.Item
                label="Number of Days"
                name="number_of_days"
                rules={[{ required: true, message: "Enter number of days" }]}
              >
                <Input type="number" min={1} placeholder="Enter number of days" />
              </Form.Item>
            )}

            <Form.Item
              label="Pickup Location"
              name="pickup_location"
              rules={[{ required: true, message: "Enter pickup location" }]}
            >
              {isLoaded ? (
                <Autocomplete onLoad={(ref) => (pickupRef.current = ref)} onPlaceChanged={() => handlePlaceChange("pickup_location", pickupRef)}>
                  <Input prefix={<EnvironmentOutlined />} placeholder="Pickup Location" />
                </Autocomplete>
              ) : (
                <Input disabled placeholder="Loading maps..." />
              )}
            </Form.Item>

            <Form.Item
              label="Drop-off Location"
              name="dropoff_location"
              rules={[{ required: true, message: "Enter drop-off location" }]}
            >
              {form.getFieldValue("transport_service") === "Hotel to Airport Pickups" ? (
                <Input value="Kigali International Airport" disabled />
              ) : isLoaded ? (
                <Autocomplete onLoad={(ref) => (dropoffRef.current = ref)} onPlaceChanged={() => handlePlaceChange("dropoff_location", dropoffRef)}>
                  <Input prefix={<EnvironmentOutlined />} placeholder="Drop-off Location" />
                </Autocomplete>
              ) : (
                <Input disabled placeholder="Loading maps..." />
              )}
            </Form.Item>

            <Form.Item
              label="Pickup Date"
              name="pickup"
              rules={[{ required: true, message: "Select pickup date" }]}
            >
              <DatePicker className="w-full" suffixIcon={<CalendarOutlined />} />
            </Form.Item>

            <Form.Item
              label="Pickup Time"
              name="dropoff"
              rules={[{ required: true, message: "Select pickup time" }]}
            >
              <TimePicker format="HH:mm" className="w-full" suffixIcon={<CalendarOutlined />} />
            </Form.Item>

            <div className="col-span-2 text-center mt-2">
              <Button type="primary" size="large" htmlType="submit" className="px-10 rounded-full bg-gradient-to-r from-purple-700 to-pink-500">
                Submit Transport
              </Button>
            </div>
          </div>
        </Form>
      </div>

      {/* Right Side Advertisement Section */}
      <div className="w-full md:w-[320px]">
        <Card title="Sponsored Ads" className="shadow-md border border-gray-200">
          {loadingAds ? (
            <Spin />
          ) : advertisements.length > 0 ? (
            advertisements.map((ad) => (
              <div key={ad.id} className="mb-4 border-b pb-2">
                {ad.image && (
                  <img
                    src={`https://switchiify.net.rw/bonetProject/backend/public/${ad.image}`}
                    alt={ad.adv_title}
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

export default TransportCard;
