import React from "react";
import { CiFacebook } from "react-icons/ci";
import { CiInstagram } from "react-icons/ci";
import { FaXTwitter } from "react-icons/fa6";
import { CiLinkedin } from "react-icons/ci";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700">
      <div className="container mx-auto px-6 py-12">
        <div className="bg-gradient-to-r from-blue-100 to-white p-8 rounded-xl flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            Hire the best developers and designers around!
          </h2>
          <button className="bg-orange-400 text-white px-6 py-2 rounded-lg shadow-lg hover:bg-orange-500">
            Hire Top Developers
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div>
            <p className="text-sm">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            {/* <div className="flex items-center mt-4 space-x-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/75/Google_Play_Store_badge_EN.svg" alt="Google" className="h-6" />
              <span className="bg-gray-200 px-3 py-1 rounded-md text-sm">100</span>
            </div> */}
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Links</h3>
            <ul className="space-y-2 text-sm">
              <li>About Us</li>
              <li>Services</li>
              <li>Case Studies</li>
              <li>How It Works</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Areas We Serve</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
            <p className="text-sm">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            <p className="mt-2 text-sm font-medium">+923138561921</p>
          </div>
        </div>

        <div className="flex justify-between items-center mt-12 border-t pt-6">
        <div className="">
  <p className="text-xs">
    &copy; {new Date().getFullYear()} Copyright by IK Developers. All rights reserved.
  </p>
</div>

          <div className="flex space-x-4">
            <span className="text-gray-500 cursor-pointer hover:text-gray-800"><FaFacebook /></span>
            <span className="text-gray-500 cursor-pointer hover:text-gray-800"><FaInstagram /></span>
            <span className="text-gray-500 cursor-pointer hover:text-gray-800"><FaTwitter /></span>
            <span className="text-gray-500 cursor-pointer hover:text-gray-800"><FaLinkedin /></span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
