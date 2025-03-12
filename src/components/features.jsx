import React from "react";
import { RiShieldCheckLine } from "react-icons/ri";
import { CiBarcode } from "react-icons/ci";
import { LuSearchCheck } from "react-icons/lu";
import { FaRegFileCode } from "react-icons/fa";
import { FaBug } from "react-icons/fa";


const features = [
  {
    title: "UX Driven Engineering",
    description:
      "Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.",
    icon: <CiBarcode className="w-6 h-6 text-white" />,
    iconBg: "bg-black",
  },
  {
    title: "Developing Shared Understanding",
    description:
      "Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.",
    icon: <LuSearchCheck className="w-6 h-6 text-white" />,
    iconBg: "bg-blue-500",
  },
  {
    title: "Proven Experience and Expertise",
    description:
      "Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.",
    icon: <RiShieldCheckLine className="w-6 h-6 text-white" />,
    iconBg: "bg-pink-500",
  },
  {
    title: "Security & Intellectual Property (IP)",
    description:
      "Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.",
    icon: <FaRegFileCode className="w-6 h-6 text-white" />,
    iconBg: "bg-green-500",
  },
  {
    title: "Code Reviews",
    description:
      "Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.",
    icon: <FaRegFileCode className="w-6 h-6 text-white" />,
    iconBg: "bg-yellow-500",
  },
  {
    title: "Quality Assurance & Testing",
    description:
      "Unlike other companies, we are a UX first development company. Projects are driven by designers and they make sure design and experiences translate to code.",
    icon: <FaBug className="w-6 h-6 text-white" />,
    iconBg: "bg-purple-500",
  },
];

const DesignDevelopmentApproach = () => {
  return (
    <div className="py-16 px-6 max-w-7xl mx-auto text-center">
      <h2 className="text-gray-700 text-lg font-medium">Our design and</h2>
      <h3 className="text-2xl font-bold text-gray-900">development approach</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {features.map((feature, index) => (
          <div key={index} className="bg-white shadow-md p-6 rounded-lg text-left flex items-start">
            <div className={`w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center ${feature.iconBg} mr-4`}>
              {feature.icon}
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900">{feature.title}</h4>
              <p className="text-gray-600 mt-2 text-sm">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DesignDevelopmentApproach;
