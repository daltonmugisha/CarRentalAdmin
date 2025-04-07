import React from "react";
import { useNavigate } from "react-router-dom";

const images = [
  { src: "../assets/images/conv.jpg", caption: "Convetion center" },
  { src: "../assets/images/k2.webp", caption: "King's Palace" },
  { src: "../assets/images/memo.jpg", caption: "Kigali Genocide Memorial" },
  { src: "../assets/images/k3.jpg", caption: "Akagera National park" },
  { src: "../assets/images/kiv.jpg", caption: "Lake Kivu" },
  { src: "../assets/images/vov.jpg", caption: "Volcanoes National Park" },
  { src: "../assets/images/part1.jpg", caption: "Classic Hotels" },
  { src: "../assets/images/tea.webp", caption: "Rwanda's Coffee and Tea Plantations:" },
  { src: "../assets/images/nyu5.jpg", caption: "Nyungwe National Park" },
  { src: "../assets/images/gis3.jpg", caption: "Gisenyi Beach" },
  { src: "../assets/images/huye.JPG", caption: "Huye National Museum" },
  { src: "../assets/images/muhazi.jpg", caption: "Muhazi lake" },
];

const Gallery = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto p-5 overflow-auto">
      {/* Title with Gradient */}
      <h1 className="text-4xl font-bold text-center bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-6">
        <span className="text-gray-700">Visit</span> Rwanda
      </h1>

      {/* Gallery Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div key={index} className="relative">
            <img src={image.src} alt={image.caption} className="w-full h-40 object-cover rounded-lg" />
            <div className="absolute bottom-2 left-2 bg-gradient-to-r from-[#57007B] to-[#F76680] bg-opacity-50 text-white text-sm px-2 py-1 rounded">
              {image.caption}
            </div>
          </div>
        ))}
      </div>

      {/* Visit Rwanda Button */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={() => navigate("/visitrwanda")}
          style={{borderRadius:'10px'}}className="w-50 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white font-semibold px-6 py-3  shadow-md hover:shadow-lg transition duration-300"
        >
          Visit Rwanda
        </button>
      </div>
    </div>
  );
};

export default Gallery;
