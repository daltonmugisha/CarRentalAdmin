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
import { TimePicker } from "antd";

const { Option } = Select;

const TransportCard = () => {
  const [formData, setFormData] = useState({
    names: "",
    email: "",
    transport_service: null,
    transport_type: null,
    seats: "",
    rent_time: "",
    pickup_location: "",
    dropoff_location: "",
    pickup: null,
    dropoff: null,
  });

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

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePlaceChange = (field, ref) => {
    const place = ref.current.getPlace();
    if (place && place.formatted_address) {
      handleChange(field, place.formatted_address);
    }
  };

  const handleTransportServiceChange = (value) => {
    if (value === "Hotel to Airport Pickups") {
      setFormData((prev) => ({
        ...prev,
        transport_service: value,
        dropoff_location: "Kigali International Airport",
        rent_time: "",
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        transport_service: value,
        dropoff_location: "",
      }));
    }
  };

  const handleContactNow = async () => {
    const {
      names,
      email,
      transport_service,
      transport_type,
      seats,
      rent_time,
      pickup_location,
      dropoff_location,
      pickup,
      dropoff,
    } = formData;

    if (
      !names ||
      !email ||
      !transport_service ||
      !transport_type ||
      !seats ||
      (transport_service !== "Hotel to Airport Pickups" && !rent_time) ||
      !pickup_location ||
      !dropoff_location ||
      !pickup ||
      !dropoff
    ) {
      toast.error("Please fill all required fields!");
      return;
    }

    const payload = {
      names,
      email,
      transport_service,
      transport_type,
      seats,
      rent_time: rent_time || null,
      pickup_location,
      dropoff_location,
      pickup: pickup.format("YYYY-MM-DD"),
      dropoff: dropoff.format("HH:mm:ss"),
    };

    try {
      const response = await axios.post(
        "https://switchiify.net.rw/bonetProject/backend/public/transportBooking",
        payload
      );

      if (response.data.id) {
        toast.success("Transport request submitted successfully!");
        setFormData({
          names: "",
          email: "",
          transport_service: null,
          transport_type: null,
          seats: "",
          rent_time: "",
          pickup_location: "",
          dropoff_location: "",
          pickup: null,
          dropoff: null,
        });
      } else {
        toast.error("Submission failed. Try again.");
      }
    } catch (error) {
      console.error("Submit error:", error);
      toast.error("An error occurred while submitting.");
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <ToastContainer />

      {/* Left - Form Section */}
      <div className="flex-1">
        <Card
          title="Transport Details"
          className="shadow-lg rounded-xl"
          bodyStyle={{ padding: 24 }}
        >
          {/* Basic Info */}
          <Row gutter={24} className="mb-5">
            <Col span={12}>
              <Input
                prefix={<UserOutlined />}
                placeholder="Full Name"
                value={formData.names}
                onChange={(e) => handleChange("names", e.target.value)}
              />
            </Col>
            <Col span={12}>
              <Input
                prefix={<MailOutlined />}
                placeholder="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </Col>
          </Row>

          {/* Transport Selection */}
          <Row gutter={24} className="mb-5">
            <Col span={24}>
              <Select
                placeholder="Select Transport Service"
                className="w-full"
                value={formData.transport_service}
                onChange={handleTransportServiceChange}
              >
                <Option value="Airport Transfers">Airport Transfers</Option>
                <Option value="Hotel to Airport Pickups">Hotel to Airport Pickups</Option>
                <Option value="Local Business Transport">Local Business Transport</Option>
                <Option value="City Tours & Excursions">City Tours & Excursions</Option>
                <Option value="Conference & Event Transport">Conference & Event Transport</Option>
              </Select>
            </Col>
          </Row>

          <Row gutter={24}>
            <Col span={12}>
              <Select
                placeholder="Select Transport Type"
                className="w-full"
                value={formData.transport_type}
                onChange={(value) => handleChange("transport_type", value)}
              >
                <Option value="Business & VIP Transport">Business & VIP Transport</Option>
                <Option value="Tourist Transport Services">Tourist Transport Services</Option>
              </Select>
            </Col>
          </Row>

          {/* Seats and Locations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
            <div className="space-y-4">
              <Input
                prefix={<TeamOutlined />}
                type="number"
                placeholder="Number of Seats"
                value={formData.seats}
                onChange={(e) => handleChange("seats", e.target.value)}
              />

              {formData.transport_service !== "Hotel to Airport Pickups" && (
                <Select
                  className="w-full"
                  value={formData.rent_time || undefined}
                  onChange={(value) => handleChange("rent_time", value)}
                  placeholder="Select Rent Time"
                >
                  <Option value="whole day">Whole Day</Option>
                  <Option value="half day">Half Day</Option>
                </Select>
              )}
            </div>

            <div className="space-y-4">
              {isLoaded && (
                <>
                  <Autocomplete
                    onLoad={(ref) => (pickupRef.current = ref)}
                    onPlaceChanged={() => handlePlaceChange("pickup_location", pickupRef)}
                  >
                    <Input
                      prefix={<EnvironmentOutlined />}
                      placeholder="Pickup Location"
                      value={formData.pickup_location}
                      onChange={(e) => handleChange("pickup_location", e.target.value)}
                    />
                  </Autocomplete>

                  {formData.transport_service !== "Hotel to Airport Pickups" ? (
                    <Autocomplete
                      onLoad={(ref) => (dropoffRef.current = ref)}
                      onPlaceChanged={() => handlePlaceChange("dropoff_location", dropoffRef)}
                    >
                      <Input
                        prefix={<EnvironmentOutlined />}
                        placeholder="Drop-off Location"
                        value={formData.dropoff_location}
                        onChange={(e) => handleChange("dropoff_location", e.target.value)}
                      />
                    </Autocomplete>
                  ) : (
                    <Input
                      prefix={<EnvironmentOutlined />}
                      value="Kigali International Airport"
                      disabled
                    />
                  )}
                </>
              )}

              <div className="flex gap-4">
                <DatePicker
                  className="w-1/2"
                  placeholder="Pickup Date"
                  suffixIcon={<CalendarOutlined />}
                  value={formData.pickup}
                  onChange={(date) => handleChange("pickup", date)}
                />

                <TimePicker
                  className="w-1/2"
                  placeholder="Pickup Time"
                  format="HH:mm"
                  suffixIcon={<CalendarOutlined />}
                  value={formData.dropoff}
                  onChange={(time) => handleChange("dropoff", time)}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Button
              type="primary"
              size="large"
              className="px-10 rounded-full bg-gradient-to-r from-purple-700 to-pink-500"
              onClick={handleContactNow}
            >
              Submit Transport
            </Button>
          </div>
        </Card>
      </div>

      {/* Right - Advertisement Card */}
      <div className="w-full md:w-[320px]">
        <Card title="Sponsored Services" className="shadow-md border border-gray-200">
          {loadingAds ? (
            <div className="text-center py-6">
              <Spin />
            </div>
          ) : advertisements.length > 0 ? (
            advertisements.map((ad) => (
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
    </div>
  );
};

export default TransportCard;
