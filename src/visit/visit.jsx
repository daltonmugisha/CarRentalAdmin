import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBolt,
  faMoneyBillWave,
  faGlobeAfrica,
  faShieldAlt,
  faMicrochip,
  faLeaf
} from '@fortawesome/free-solid-svg-icons';

const benefits = [
  {
    icon: <FontAwesomeIcon icon={faBolt} className="text-xl text-[#57007B]" />,
    title: 'Easy & Fast Business Setup',
    description: 'Register a company in just 6 hours.',
    moreDescription: 'With streamlined digital services and a dedicated investment promotion agency, setting up a business in Rwanda is fast and straightforward.',
  },
  {
    icon: <FontAwesomeIcon icon={faMoneyBillWave} className="text-xl text-[#57007B]" />,
    title: 'Full Ownership & Tax Benefits',
    description: '100% foreign ownership, tax incentives.',
    moreDescription: 'Investors enjoy full repatriation of profits, tax holidays, and zero import duties for strategic sectors.',
  },
  {
    icon: <FontAwesomeIcon icon={faGlobeAfrica} className="text-xl text-[#57007B]" />,
    title: 'Strategic Location',
    description: 'Gateway to 177M+ East African consumers.',
    moreDescription: 'Rwanda is centrally located in Africa, providing easy access to multiple regional markets including EAC and AfCFTA.',
  },
  {
    icon: <FontAwesomeIcon icon={faShieldAlt} className="text-xl text-[#57007B]" />,
    title: 'Safe & Business-Friendly',
    description: 'One of Africa’s safest countries.',
    moreDescription: 'Rwanda boasts low crime rates, stable leadership, and a zero-tolerance policy on corruption, making it a haven for business.',
  },
  {
    icon: <FontAwesomeIcon icon={faMicrochip} className="text-xl text-[#57007B]" />,
    title: 'Modern Infrastructure & Innovation',
    description: 'Strong ICT and logistics sector.',
    moreDescription: 'From fiber-optic internet to smart city planning, Rwanda is investing heavily in 21st-century infrastructure.',
  },
  {
    icon: <FontAwesomeIcon icon={faLeaf} className="text-xl text-[#57007B]" />,
    title: 'Green & Sustainable Economy',
    description: 'Incentives for eco-friendly businesses.',
    moreDescription: 'The government supports clean tech, electric mobility, and sustainable agriculture through targeted policies and grants.',
  },
];

const VisitRwanda = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const handleToggle = (index) => {
    setExpandedIndex(index === expandedIndex ? null : index);
  };

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      {/* Title & Subtitle */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold max-w-[35pc] ml-0 md:ml-[20pc] bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
          <span className="text-gray-700">Why Rwanda is a Gre</span>at Business Destination
        </h2>
        <p className="text-gray-600 mt-2 text-[15px]">
          Explore why Rwanda is the best place to invest and grow your business in Africa.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            onClick={() => handleToggle(index)}
            className={`bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 cursor-pointer ${
              expandedIndex === index ? 'ring-2 ' : ''
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              {benefit.icon}
              <h3 className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
                {benefit.title}
              </h3>
            </div>
            <p className="text-gray-600 text-sm">{benefit.description}</p>
            {expandedIndex === index && (
              <p className="text-gray-700 text-sm mt-3">{benefit.moreDescription}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default VisitRwanda;
