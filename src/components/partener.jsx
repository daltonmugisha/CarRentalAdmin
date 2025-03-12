import React from "react";

const partners = [
  "/path-to-logo1.png",
  "/path-to-logo2.png",
  "/path-to-logo3.png",
  "/path-to-logo4.png",
  "/path-to-logo5.png",
  "/path-to-logo6.png",
];

const PartnerLogos = () => {
  return (
    <div className="bg-white py-6">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-center items-center gap-8 flex-wrap">
          {partners.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Partner ${index + 1}`}
              className="h-12 md:h-16 object-contain"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnerLogos;
