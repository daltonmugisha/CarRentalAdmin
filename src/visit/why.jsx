import React from 'react';

const WhyInvest = () => {
  return (
    <div className="bg-white p-6 md:p-12 max-w-7xl mx-auto">
      {/* Title with gradient */}
      <h1 className="text-4xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">
        <span className="text-gray-700">Ready t</span>o invest?
      </h1>

      {/* Subtitle */}
      <p className="text-xl text-gray-600 mb-10">
        Bonet Elite Services makes the process seamless. Let’s get started today!
      </p>

      {/* Card */}
      <div className="bg-gray-100 rounded-2xl shadow-md flex flex-col md:flex-row items-center overflow-hidden">
        {/* Image on the left */}
        <div className="w-full md:w-1/2 h-64 md:h-150">
          <img
            src="../assets/images/kiga1.jpeg"  // Path to your image
            alt="Business/Investment in Rwanda"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text content on the right */}
        <div className="w-full md:w-1/2 p-6 md:p-10">
          <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">
            How Bonet can help investors set up and grow
          </h2>
          <h3 className=" font-medium text-gray-700 mb-2">
            How Bonet Elite Services Simplifies Business Setup and Growth
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Setting up and running a business in Rwanda should be exciting, not overwhelming. 
            At Bonet Elite Services, we take the hassle out of business registration and licensing 
            by handling everything for you, seamlessly and efficiently.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Whether you're an investor seeking an Investment Certificate, an entrepreneur launching 
            a startup, or an established business needing sector-specific permits, we ensure a smooth, 
            stress-free process.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            From paperwork to approvals, we navigate the complexities so you don’t have to. With our 
            expertise, you save time, avoid delays, and focus on what truly matters – growing your 
            business with confidence.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhyInvest;
