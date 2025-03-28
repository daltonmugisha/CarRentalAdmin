import { FaPhoneAlt } from "react-icons/fa";

export default function ExecutiveApartments() {
  return (
    <div className="flex flex-col md:flex-row mb-10 max-w-screen-xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden p-6">
      {/* Left Side - Image */}
      <div className="md:w-1/2 w-full">
        <img
          src="../assets/images/apa.jpg"
          alt="Executive Apartments"
          className="w-full h-full object-cover rounded-xl"
        />
      </div>
      
      {/* Right Side - Content */}
      <div className="md:w-1/2 w-full flex flex-col justify-center p-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
          Executive Serviced Apartments
        </h2>
        <p className="text-gray-700 mt-2">
          Experience luxury, comfort, and convenience in our premium serviced apartments. Ideal for business travelers, investors, and expats in Rwanda.
        </p>
        <ul className="mt-4 space-y-2 text-gray-700">
          <li className="flex items-center"><span className="text-lg mr-2">•</span> Fully Furnished & Serviced – High-end apartments with all amenities.</li>
          <li className="flex items-center"><span className="text-lg mr-2">•</span> Prime Locations – Close to business districts and major landmarks.</li>
          <li className="flex items-center"><span className="text-lg mr-2">•</span> Short & Long-Term Stays – Flexible rental options.</li>
        </ul>
        <div className="mt-6 flex justify-center">
          <button className="flex items-center bg-gradient-to-r from-[#57007B] to-[#F76680] text-white px-6 py-3 rounded-lg shadow-md hover:opacity-90 transition">
            <FaPhoneAlt className="mr-2" /> Book Your Stay Today!
          </button>
        </div>
      </div>
    </div>
  );
}
