import React from "react";

const InvestingInRwanda = () => {
  return (
      <div className="mb-20">
          <h1 className="mt-20 text-gray-700 mb-5 text-3xl font-bold">How to Start a Business<span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent"> in Rwanda as a Foreigner </span></h1>
    <div className="max-w-screen-lg mx-auto p-6 bg-white shadow-lg rounded-lg">
      {/* Full Screen Why Invest in Rwanda */}
      <div className="bg-gray-100 p-8 rounded-lg shadow mb-6">
        <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent text-center">Why Invest in Rwanda?</h2>
        <p className="text-gray-600 mt-4 text-center">
          Rwanda ranks <strong>38th globally</strong> and <strong>2nd in Africa</strong> for ease of doing business. With an online registration
          process that takes just six hours, it is an attractive investment destination.
        </p>
      </div>

      {/* Step 1: Prepare for Registration & Necessary Documents */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gray-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Prepare for Registration</h2>
          <ul className="list-disc list-inside text-gray-600 mt-2">
            <li>Have an active email address.</li>
            <li>Keep your ID or Passport ready.</li>
            <li>Determine your company name, business activities, and office address.</li>
            <li>Collect shareholders’, board members’, and directors’ particulars.</li>
          </ul>
        </div>
        
        <div className="bg-gray-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Necessary Documents</h2>
          <ul className="list-disc list-inside text-gray-600 mt-2">
            <li>Notarized Power of Attorney.</li>
            <li>Notarized Memorandum Articles of Association.</li>
            <li>Notarized Certificate of Registration/Incorporation.</li>
            <li>Notarized Resolution authorizing the opening of a branch.</li>
          </ul>
        </div>
      </div>

      {/* Register Online & Register, Declare, and Pay Taxes */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="bg-gray-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Register Online</h2>
          <ul className="list-disc list-inside text-gray-600 mt-2">
            <li>Access the RDB business registration system.</li>
            <li>Choose the appropriate business category.</li>
            <li>Complete the business registration application online.</li>
          </ul>
        </div>

        <div className="bg-gray-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Register, Declare, and Pay Taxes</h2>
          <ul className="list-disc list-inside text-gray-600 mt-2">
            <li>Register for taxes, including VAT if applicable.</li>
            <li>Ensure compliance with all tax obligations.</li>
            <li>Seek tax advisory for proper guidance.</li>
          </ul>
        </div>
      </div>

      {/* Key Information */}
      <div className="bg-gray-100 p-6 rounded-lg shadow mt-6">
        <h2 className="text-xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Key Information</h2>
        <ul className="list-disc list-inside text-gray-600 mt-2">
          <li>No business registration fees required.</li>
          <li>Company registration takes only 6 hours.</li>
          <li>The entire process is online, eliminating the need for physical presence.</li>
        </ul>
      </div>

      {/* Step 2: Requirements to Get an Investment Certificate */}
      <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent text-center mt-8">Step 2: Requirements to Get an Investment Certificate</h2>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="bg-gray-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Online Application</h2>
          <ul className="list-disc list-inside text-gray-600 mt-2">
            <li>Apply online at <a href="https://osc.rdb.rw" className="text-blue-500">osc.rdb.rw</a>.</li>
            <li>Obtain a Company Incorporation Certificate from RDB.</li>
            <li>Use the Company Code/TIN for online applications.</li>
          </ul>
        </div>

        <div className="bg-gray-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Application Letter</h2>
          <p className="text-gray-600 mt-2">Write an application letter addressed to the CEO of Rwanda Development Board requesting an Investment Certificate.</p>
        </div>
      </div>

      {/* Business Plan Requirements */}
      <div className="bg-gray-100 p-6 rounded-lg shadow mt-6 mx-auto text-left ">
        <h2 className="text-xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Business Plan Requirements</h2>
        <ul className="list-disc list-inside text-gray-600 mt-2">
          <li><strong>Executive Summary:</strong> Outline the key aspects of the project.</li>
          <li><strong>Project Promoter(s) Profile:</strong> Details about the people behind the project.</li>
          <li><strong>Project Background:</strong> Information on the origins and development of the project.</li>
          <li><strong>Market Study/Analysis:</strong> Insights into market conditions and potential.</li>
          <li><strong>Financial Information:</strong> Level of loan and equity financing, if any.</li>
          <li><strong>Projected Income and Expenditure:</strong> Statements for the next 5 years.</li>
          <li><strong>Planned Investment:</strong> Financial schedule & capital cost for the next 5 years.</li>
          <li><strong>Projected Balance Sheet:</strong> Financial projections for the next 5 years.</li>
          <li><strong>Loan Amortization Schedule:</strong> If any bank loans are involved.</li>
        </ul>
      </div>
    </div>
    </div>
  );
};

export default InvestingInRwanda;
