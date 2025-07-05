import { useState } from "react";
import { Card } from "antd";
import { CompassOutlined, CarOutlined } from "@ant-design/icons";
import TourGuideForm from "./tourguideform";
import TourTransportForm from "./tourtransportfrom";
import TourMore from "./TourMore"; // 👈 Make sure this import is correct

const TourTypeSelector = ({ onTourSubmit }) => {
  const [activeForm, setActiveForm] = useState(null);

  const handleGuideFinish = (values) => {
    const payload = { type: "guide", data: values };
    onTourSubmit(payload); // Pass data up
    console.log("Guide Form Data Submitted:", values);
  };

  const handleTransportFinish = (values) => {
    const payload = { type: "transport", data: values };
    onTourSubmit(payload); // Pass data up
    console.log("Transport Form Data Submitted:", values);
  };

  const cardStyle = (type) =>
    activeForm === type
      ? { backgroundColor: "#e6f7ff", borderColor: "#91d5ff" }
      : {};

  return (
    <div>
      {/* Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card
          hoverable
          onClick={() => setActiveForm("guide")}
          style={cardStyle("guide")}
          className="cursor-pointer border transition-all"
        >
          <span className="text-3xl text-blue-500 mb-2">
            <CompassOutlined />
          </span>
          <h3 className="text-xl text-blue-400 font-semibold">Tourism Guide</h3>
          <p>Find a local tour guide for your next trip</p>
        </Card>

        <Card
          hoverable
          onClick={() => setActiveForm("transport")}
          style={cardStyle("transport")}
          className="cursor-pointer border transition-all"
        >
          <span className="text-3xl text-blue-500 mb-2">
            <CarOutlined />
          </span>
          <h3 className="text-xl text-blue-400 font-semibold">Tourism Transport</h3>
          <p>Book your tour vehicle or transport easily</p>
        </Card>
      </div>

      {/* Forms (shown only before submission) */}
      <div className="mt-4">
        {activeForm === "guide" && (
          <TourGuideForm onFinish={handleGuideFinish} />
        )}
        {activeForm === "transport" && (
          <TourTransportForm onFinish={handleTransportFinish} />
        )}
      </div>
    </div>
  );
};

export default TourTypeSelector;