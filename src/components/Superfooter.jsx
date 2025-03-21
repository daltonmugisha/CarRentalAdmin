import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { motion } from "framer-motion";

const SuperFooter = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: -50 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-white text-gray-700 text-sm border-t border-gray-200"
    >
      {/* SVG Gradient Definition */}
      <svg width="0" height="0">
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#57007B" />
            <stop offset="100%" stopColor="#F76680" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        {/* First Column */}
        <div className="flex flex-col items-center md:items-start">
          <img src="../assets/images/logo.png" alt="Logo" className="h-15 w-15" />
          <p className="mt-4 text-gray-500 max-w-xs">
          At Bonet Concierge Services, we make travel, business, and investment easy so you can focus on what truly matters. Let’s make your experience in Rwanda seamless and successful!
          </p>
        </div>

        {/* Second Column - Links */}
        <div>
          <h3 className="font-bold text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li><a href="/about-us" className="text-gray-500 hover:text-black transition-colors duration-200">About Us</a></li>
            <li><a href="/services" className="text-gray-500 hover:text-black transition-colors duration-200">Services</a></li>
            <li><a href="/bookNow" className="text-gray-500 hover:text-black transition-colors duration-200">Book Now</a></li>
            <li><a href="/pricing" className="text-gray-500 hover:text-black transition-colors duration-200">Pricing</a></li>
          </ul>
        </div>

        {/* Third Column - Contact */}
        <div>
          <h3 className="font-bold text-transparent bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text mb-4">
            Contact Us
          </h3>
          <p className="text-gray-500 mb-2">
            Contact us to experience booking and scheduling effortlessly with AI-powered assistance while you focus on what matters most.
          </p>

          <p className="text-gray-500 font-medium">
            <span className="">WhatsApp/Call:</span> +XXXX XXX XXX
          </p>
          <p className="text-gray-500 font-medium">
            <span className="">Email:</span> info@bonetconcierge.com
          </p>
          <p className="text-gray-500 font-medium">
            <span className="">Location:</span> Kigali, Rwanda
          </p>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start space-x-4 mt-4">
            {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, index) => (
              <div
                key={index}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 cursor-pointer transition duration-200"
              >
                <Icon className="text-lg" style={{ fill: "url(#gradient)" }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-t border-gray-300 mx-6" />

      {/* Bottom Section */}
      <div className="text-center py-4 text-gray-500">
        &copy; {new Date().getFullYear()} BonetConciergeServices All rights reserved.
      </div>
    </motion.footer>
  );
};

export default SuperFooter;
