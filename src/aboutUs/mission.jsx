import React from 'react';

const AIEnhancedBusinessComponent = () => {
  return (
    <div className="text-center py-12 px-4">
      {/* <h1 className="text-4xl font-bold text-gray-700 mb-8">
        Mission & Vision for <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Bonet Elite Services</span>
      </h1> */}
      
      <div className="flex flex-col md:flex-row justify-center items-center gap-6">


      <div 
          className="bg-white border border-gray-200 shadow-lg rounded-lg p-8 w-full md:w-3/5 cursor-pointer transition-all duration-300 hover:bg-gray-100"
        >
          <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4 text-center">Vision Statement</h2>
          <p className="text-gray-600 text-center">
            To be the leading Elite service provider in Rwanda, offering seamless and professional solutions in travel, 
            investment, and business support to individuals and companies worldwide.
          </p>
        </div>
        {/* Mission Card */}
        <div 
          className="bg-white border border-gray-200 shadow-lg rounded-lg p-8 w-full md:w-3/5 cursor-pointer transition-all duration-300 hover:bg-gray-100"
        >
          <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4 text-center">Mission Statement</h2>
          <p className="text-gray-600 text-center">
            We provide high-quality Elite services tailored to the needs of travelers, investors, and businesses. 
            Our expertise in hospitality, business consulting, and HR solutions ensures a smooth and hassle-free experience 
            for our clients, helping them succeed in Rwanda.
          </p>
        </div>
        
        {/* Vision Card */}
        
      </div>
    </div>
  );
};

export default AIEnhancedBusinessComponent;
