import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const pricingPlans = [
  {
    title: "Basic",
    price: "$19/mo",
    features: ["AI Booking", "Basic Reporting", "Limited Support"],
    gradient: "from-[#57007B] to-[#F76680]",
  },
  {
    title: "Pro",
    price: "$49/mo",
    features: ["Advanced AI Scheduling", "Full Business Insights", "Priority Support"],
    gradient: "from-[#6675F7] to-[#57007B]",
  },
  {
    title: "Enterprise",
    price: "Custom Pricing",
    features: ["All Pro Features", "Custom Integrations", "24/7 Dedicated Support"],
    gradient: "from-[#F76680] to-[#FFB700]",
  },
];

export default function Pricing() {
  return (
    <div className="w-full flex flex-col items-center p-8">
      <h2 className="text-black text-2xl font-bold text-center mb-6">
        Pricing <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Plans</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            className={`border p-6 rounded-lg shadow-md transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-xl bg-gradient-to-r ${plan.gradient} text-white`}
          >
            <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
            <p className="text-3xl font-bold mb-4">{plan.price}</p>
            <ul className="mb-4">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 mb-2">
                  <FaCheckCircle className="text-green-300" /> {feature}
                </li>
              ))}
            </ul>
            <button className="w-full bg-white text-black py-2 rounded-md font-bold hover:bg-gray-200 transition-all">
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
