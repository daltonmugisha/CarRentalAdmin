import React, { useEffect, useState } from "react";
import { Row, Col } from "antd";
import { useRef } from "react";
import {Card,Select,Input,DatePicker,TimePicker,Button,message,} from "antd";
import {TeamOutlined,ClockCircleOutlined,EnvironmentOutlined,CalendarOutlined,} from "@ant-design/icons";
import { useJsApiLoader, Autocomplete } from "@react-google-maps/api";

const { Option, OptGroup } = Select;

const TransportCard = ({ bookTransport }) => {
  const [transport, setTransport] = useState([]);
  const [transportType, setTransportType] = useState(null);
  const [formData, setFormData] = useState({
  carType: null,seats: "",rentTime: "",pickupLocation: "",dropoffLocation: "",pickupDate: null,pickupTime: null,dropoffDate: null,dropoffTime: null,});

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyDBaDarG-S951BPfZoUCScMSe_T_v8M0pE",
    libraries: ["places"],
  });
  

  useEffect(() => {
    // You can replace this with real data fetch if needed
    const transportInfo = []; // Add default transport list if needed
    setTransport(transportInfo);
  }, []);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleContactNow = () => {
    if (!formData.carType || !formData.pickupLocation) {
      message.error("Please fill required fields!");
      return;
    }

    bookTransport(formData); // Send selected form data to parent
    message.success("Transport info submitted!");
  };
  const pickupRef = useRef(null);
  const dropoffRef = useRef(null);
  
  const handlePlaceChange = (field, ref) => {
    const place = ref.current.getPlace();
    if (place && place.formatted_address) {
      handleChange(field, place.formatted_address);
    }
  };
  const businessOptions = (
    <>
      <OptGroup label="A. Executive Sedans – First-Class (VIP)">
        <Option value="Mercedes-Benz E-Class / S-Class">Mercedes-Benz E-Class / S-Class</Option>
        <Option value="BMW 5 Series / 7 Series">BMW 5 Series / 7 Series</Option>
        <Option value="Audi A6 / A8">Audi A6 / A8</Option>
        <Option value="Toyota Crown">Toyota Crown</Option>
      </OptGroup>
      <OptGroup label="B. Luxury SUVs – First-Class (VIP)">
        <Option value="Toyota Land Cruiser V8 / VX">Toyota Land Cruiser V8 / VX</Option>
        <Option value="Lexus LX570">Lexus LX570</Option>
        <Option value="Range Rover Vogue / Sport">Range Rover Vogue / Sport</Option>
        <Option value="BMW X5 / X7">BMW X5 / X7</Option>
        <Option value="Mercedes-Benz GLE / GLS">Mercedes-Benz GLE / GLS</Option>
      </OptGroup>
      <OptGroup label="C. Business-Class Sedans – Second-Class (Executive)">
        <Option value="Toyota Premio / Allion">Toyota Premio / Allion</Option>
        <Option value="Nissan Teana / Altima">Nissan Teana / Altima</Option>
        <Option value="Honda Accord">Honda Accord</Option>
        <Option value="Mazda 6">Mazda 6</Option>
      </OptGroup>
      <OptGroup label="D. Reliable SUVs – Second-Class (Business & NGO Use)">
        <Option value="Toyota RAV4">Toyota RAV4</Option>
        <Option value="Mitsubishi Outlander">Mitsubishi Outlander</Option>
        <Option value="Nissan X-Trail">Nissan X-Trail</Option>
        <Option value="Hyundai Santa Fe">Hyundai Santa Fe</Option>
      </OptGroup>
      <OptGroup label="E. Luxury Vans – VIP Group Transport">
        <Option value="Toyota Alphard / Vellfire">Toyota Alphard / Vellfire</Option>
        <Option value="Mercedes-Benz V-Class">Mercedes-Benz V-Class</Option>
      </OptGroup>
    </>
  );  
 
  const touristOptions = [
    {
      label: "SUVs for Adventure Travel",
      options: [
        { value: "Toyota RAV4", label: "Toyota RAV4" },
        { value: "Nissan X-Trail", label: "Nissan X-Trail" },
        { value: "Mitsubishi Pajero / Outlander", label: "Mitsubishi Pajero / Outlander" },
        { value: "Hyundai Tucson", label: "Hyundai Tucson" },
      ],
    },
    {
      label: "Tourist Minivans (7–14 Seaters)",
      options: [
        { value: "Toyota Noah / Voxy", label: "Toyota Noah / Voxy" },
        { value: "Honda StepWGN", label: "Honda StepWGN" },
        { value: "Nissan Serena", label: "Nissan Serena" },
        { value: "Toyota Hiace (14-seater)", label: "Toyota Hiace (14-seater)" },
      ],
    },
    {
      label: "Tourist Buses (25–45+ Seaters)",
      options: [
        { value: "Toyota Coaster (25–30 seats)", label: "Toyota Coaster (25–30 seats)" },
        { value: "Full-size Coaches (on request)", label: "Full-size Coaches (on request)" },
      ],
    },
  ];
  
  const touristAddons = (
    <div className="mt-5">
      <h4 className="font-semibold">Tourist Transport Add-ons</h4>
      <ul className="list-disc pl-5">
        <li>Experienced driver-guides</li>
        <li>Multilingual staff (English, French, Kinyarwanda)</li>
        <li>Bottled water and Wi-Fi</li>
        <li>Travel route support & itinerary suggestions</li>
        <li>Airport meet & greet</li>
      </ul>
    </div>
  );
  
  
  return (
    <div>
    <Card
      title="Transport Details"
      className="max-w-5xl mt-5 mx-auto shadow-lg rounded-xl"
      bodyStyle={{ padding: 24 }}
    >
    <div className="mb-5">
      <Row gutter={24} className="mb-5">
        <Col span={24}>
          {/* <label className="block mb-1 font-medium">Transport Services</label> */}
          <Select 
          placeholder="Select Transport Service"
          className="w-full"
          value={formData.transportService}
          onChange={(value) => handleChange("transportService", value)}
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
          {/* <label className="block mb-1 font-medium">Transport Type</label> */}
          <Select
    placeholder="Select Transport Type"
    className="w-full"
    value={formData.transportType}
    onChange={(value) => handleChange("transportType", value)}
  >
    <Option value="Business & VIP Transport">Business & VIP Transport</Option>
    <Option value="Tourist Transport Services">Tourist Transport Services</Option>
  </Select>
</Col>

{formData.transportType && (
  <Col span={12}>
    <Select
      placeholder="Select Vehicle"
      className="w-full"
      showSearch
      optionFilterProp="children"
      value={formData.carType}
      onChange={(value) => handleChange("carType", value)}
      options={
        formData.transportType === "Business & VIP Transport"
          ? businessOptions
          : formData.transportType === "Tourist Transport Services"
          ? touristOptions
          : []
      }
    />
  </Col>
)}
{formData.transportType === "Tourist Transport Services" && touristAddons}

      </Row>
      </div>  

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          {/* Number of Seats */}
          <Input
            prefix={<span className="text-gray-400"><TeamOutlined /></span>}
            type="number"
            placeholder="Number of Seats"
            value={formData.seats}
            onChange={(e) => handleChange("seats", e.target.value)}
            className="w-full"
          />

          {/* Time Rent */}
          {/* <div className="w-full"> */}
  <Select
    className="w-full"
    prefix={<span className="text-gray-400"><ClockCircleOutlined /></span>}
    value={formData.rentTime || undefined}
    onChange={(value) => handleChange("rentTime", value)}
    placeholder="Select Rent Time"
  >
    <Option value="whole">Whole Day</Option>
    <Option value="half">Half Day</Option>
    <Option value="hour">Hourly</Option>
    <Option value="minute">Minutes</Option>
  </Select>
{/* </div> */}

        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Pickup Location */}
          {isLoaded && (
  <>
    <Autocomplete
      onLoad={(ref) => (pickupRef.current = ref)}
      onPlaceChanged={() => handlePlaceChange("pickupLocation", pickupRef)}
    >
      <Input
        prefix={<span className="text-gray-400"><EnvironmentOutlined /></span>}
        placeholder="Pickup Location"
        value={formData.pickupLocation}
        onChange={(e) => handleChange("pickupLocation", e.target.value)}
        className="w-full"
      />
    </Autocomplete>

    <Autocomplete
      onLoad={(ref) => (dropoffRef.current = ref)}
      onPlaceChanged={() => handlePlaceChange("dropoffLocation", dropoffRef)}
    >
      <Input
        prefix={<span className="text-gray-400"><EnvironmentOutlined /></span>}
        placeholder="Drop-off Location"
        value={formData.dropoffLocation}
        onChange={(e) => handleChange("dropoffLocation", e.target.value)}
        className="w-full"
      />
    </Autocomplete>
  </>
)}


          {/* Pickup Date and Time */}
          <div className="flex gap-4">
            <DatePicker
              className="w-1/2"
              placeholder="Pickup Date"
              suffixIcon={<CalendarOutlined />}
              value={formData.pickupDate}
              onChange={(date) => handleChange("pickupDate", date)}
            />
            <TimePicker
              className="w-1/2"
              placeholder="Pickup Time"
              value={formData.pickupTime}
              onChange={(time) => handleChange("pickupTime", time)}
            />
          </div>
        </div>
      </div>

      {/* Search Button */}
      <div className="mt-8 text-center">
        <Button
          type="primary"
          size="large"
          className="px-10 rounded-full bg-gradient-to-r from-purple-700 to-pink-500"
          onClick={handleContactNow}
        >
          Search Transport
        </Button>
      </div>
    </Card>
</div>

  );
};
export default TransportCard;
