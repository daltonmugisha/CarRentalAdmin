// components/TourGuideForm.jsx
import React from "react";
import { Form, Input, Select, DatePicker, Row, Col, Button } from "antd";

const { Option } = Select;
const { RangePicker } = DatePicker;

const TourGuideForm = ({ onFinish }) => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-400">Tour Guide Form</h1>
      <p className="text-[16px] text-gray-700 mb-10">
        Please fill out this form to search for you the best recommended tour.
      </p>
      <Form
        layout="vertical"
        className="bg-white border border-gray-300 rounded-xl shadow-md"
        onFinish={onFinish}
      >
        <Row gutter={24} className="p-5">
          <Col span={12}>
            <Form.Item label="Full Name" name="fullName">
              <Input placeholder="Enter your name" />
            </Form.Item>
            <Form.Item label="Email" name="email">
              <Input placeholder="Enter your email" />
            </Form.Item>
            <Form.Item label="Preferred Language" name="language">
              <Select placeholder="Select language">
                <Option value="english">English</Option>
                <Option value="french">French</Option>
                <Option value="kinyarwanda">Kinyarwanda</Option>
              </Select>
            </Form.Item>
            <Form.Item label="Destination(s)" name="destinations">
              <Input placeholder="e.g. Kigali, Musanze" />
            </Form.Item>
            <Form.Item label="Travel Dates" name="travelDates">
              <RangePicker className="w-full" />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item label="Tour Type" name="tourType">
              <Select mode="multiple" placeholder="Select tour types">
                <Option value="cultural">Cultural & Historical</Option>
                <Option value="nature">Nature & Wildlife</Option>
                <Option value="city">City Tours</Option>
                <Option value="adventure">Adventure / Hiking</Option>
                <Option value="relaxation">Relaxation / Wellness</Option>
                <Option value="food">Food & Drink</Option>
                <Option value="religious">Religious Sites</Option>
                <Option value="beach">Beach & Resort</Option>
              </Select>
            </Form.Item>
            <Form.Item label="Activity Level" name="activityLevel">
              <Select placeholder="Select level">
                <Option value="low">Low</Option>
                <Option value="moderate">Moderate</Option>
                <Option value="high">High</Option>
              </Select>
            </Form.Item>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item label="Budget Range ($)" name="budget">
                  <Input min={0} className="w-full" placeholder="Total" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="No of Travelers" name="travelers">
                  <Input min={1} className="w-full" placeholder="Number of travelers" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item label="Tour Duration" name="duration">
              <Select placeholder="Select duration">
                <Option value="half-day">Half-day</Option>
                <Option value="full-day">Full-day</Option>
                <Option value="multi-day">Multi-day</Option>
              </Select>
            </Form.Item>
            <Form.Item label="Transport Preference" name="transport">
              <Select placeholder="Select transport">
                <Option value="private">Private car</Option>
                <Option value="group">Group bus</Option>
                <Option value="walking">Walking</Option>
                <Option value="motorcycle">Motorcycle</Option>
                <Option value="any">Open to any</Option>
              </Select>
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item label="Special Requests" name="requests">
              <Input.TextArea rows={3} placeholder="Any special requests?" />
            </Form.Item>
          </Col>

          <Col span={24}>
            <div className="flex justify-center mt-4 mb-2">
              <Button type="primary" htmlType="submit">
                Search Tour
              </Button>
            </div>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default TourGuideForm;
