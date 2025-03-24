import { FaPhoneAlt } from "react-icons/fa";

export default function ExecutiveApartments() {
  return (
    <div className="flex flex-col mb-10 w-310 md:flex-row max-w-auto bg-white shadow-lg rounded-2xl overflow-hidden p-6">
      {/* Left Side - Image */}
      <div className="md:w-1/2">
        <img
          src="../assets/images/apa.jpg"
          alt="Executive Apartments"
          className="w-full h-full object-cover rounded-xl"
        />
      </div>
      
      {/* Right Side - Content */}
      <div className="md:w-1/2 flex flex-col justify-center p-6">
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
          <button className="flex items-center bg-gradient-to-r from-[#57007B] to-[#F76680] text-white px-3 py-3 rounded-lg shadow-md hover:opacity-90 transition w-fit">
            <FaPhoneAlt className="mr-2" /> Book Your Stay Today!
          </button>
        </div>
      </div>
    </div>
  );
}
