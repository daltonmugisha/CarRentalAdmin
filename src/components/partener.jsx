import React from "react";

const partners = [
  "../assets/images/p1.png",
  "../assets/images/p2.png",
  "../assets/images/p3.png",
  "../assets/images/p4.png",
  "../assets/images/p5.png",
];

const PartnerLogos = () => {
  return (
    <div className=" py-6 " style={{backgroundColor:'#F7F7FA',borderWidth:'1PX',borderColor:'#E7DAED'}}>
        <div className="w-20 h-1 bg-gradient-to-r from-[#57007B] to-[#F76680] mx-auto mt-2 mb-5"></div>
        <h1 className="text-gray-700 text-3xl mb-7 font-bold">Our Trus<span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">ted Partners</span></h1>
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
