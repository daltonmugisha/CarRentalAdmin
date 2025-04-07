import React from 'react';

const BusinessRegistration = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-center text-3xl max-w-[30pc] md:ml-[24pc] ml-0 font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-12">
        <span className="text-gray-700">How We Handle Business</span> Registration & Licensing for You
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="card bg-white text-gray-600 shadow-lg rounded-lg p-6">
          <h3 className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">Step-1: Consultation & Requirements Gathering</h3>
          <p>We understand your business needs and collect the necessary details.</p>
        </div>

        <div className="card bg-white text-gray-600 shadow-lg rounded-lg p-6">
          <h3 className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">Step-2: Document Preparation & Submission</h3>
          <p>We handle all paperwork and file the necessary applications.</p>
        </div>

        <div className="card bg-white text-gray-600 shadow-lg rounded-lg p-6">
          <h3 className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">Step-3: Government Liaison & Follow-up</h3>
          <p>We coordinate with the relevant authorities to ensure fast processing.</p>
        </div>

        <div className="card bg-white text-gray-600 shadow-lg rounded-lg p-6">
          <h3 className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">Step-4: Approval & Certification</h3>
          <p>We deliver your registered business or license with all legal documents.</p>
        </div>

        <div className="card bg-white text-gray-600 shadow-lg rounded-lg p-6">
          <h3 className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">Step-5: Post-Registration Support</h3>
          <p>Need tax registration, permits, or office setup? We’ve got you covered.</p>
        </div>
      </div>
    </div>
  );
};

export default BusinessRegistration;
