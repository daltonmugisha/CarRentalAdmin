import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const SuperFooter = () => {
  return (
    <footer className="bg-white text-gray-700 text-sm">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        {/* First Column */}
        <div className="flex flex-col items-center md:items-start">
          <img src="/logo.png" alt="Logo" className="h-8" />
          <p className="mt-4 text-gray-500 max-w-xs">
          Experience booking and scheduling effortless with AI-powered assistance while you focus on what matters most.
          </p>
        </div>

        {/* Second Column - Links */}
        <div>
          <h3 className="font-bold text-black mb-4">Quick Links</h3>
          <ul className="space-y-3">
            {["About Us", "Services", "Book Now", "Pricing"].map((link, index) => (
              <li key={index}>
                <a href="#" className="text-gray-500 hover:text-black transition-colors duration-200">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Third Column - Contact */}
        <div>
          <h3 className="font-bold text-black mb-4">Contact Us</h3>
          <p className="text-gray-500 mb-2">
          contact us to Experience booking and scheduling effortless with AI-powered assistance while you focus on what matters most.
          </p>
          <p className="text-black font-medium">+923183561921</p>
          {/* Social Icons */}
          <div className="flex justify-center md:justify-start space-x-4 mt-4">
            {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, index) => (
              <div
                key={index}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-black hover:bg-gray-300 cursor-pointer transition duration-200"
              >
                <Icon className="text-lg" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-t border-gray-300 mx-6" />

      {/* Bottom Section */}
      <div className="text-center py-4 text-gray-500">
        &copy; {new Date().getFullYear()} BonetConciergeServices  All rights reserved.
      </div>
    </footer>
  );
};

export default SuperFooter;
